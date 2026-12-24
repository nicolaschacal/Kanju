-- Base de Kanjuu (Neon, proyecto «kanjuuapp»)
CREATE TABLE IF NOT EXISTS cuentas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  proveedor text NOT NULL CHECK (proveedor IN ('google', 'apple')),
  proveedor_sub text NOT NULL,               -- identificador de Google o Apple; no se guarda nombre ni correo
  progreso jsonb NOT NULL DEFAULT '{}',
  version integer NOT NULL DEFAULT 1,        -- sube en cada guardado: así dos dispositivos no se pisan sin querer
  creado timestamptz NOT NULL DEFAULT now(),
  actualizado timestamptz NOT NULL DEFAULT now(),
  UNIQUE (proveedor, proveedor_sub)
);
CREATE TABLE IF NOT EXISTS sesiones (
  token_hash text PRIMARY KEY,
  cuenta_id uuid NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
  creado timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sesiones_cuenta ON sesiones (cuenta_id);
CREATE TABLE IF NOT EXISTS limites (clave text PRIMARY KEY, ventana timestamptz NOT NULL, cuenta integer NOT NULL);
-- Quién tiene Kanju completo. Una fila por origen: devolver una compra de la web no quita la de una app.
-- 'regalo' se pone a mano, solo para la cuenta del dueño
CREATE TABLE IF NOT EXISTS pases (
  cuenta_id uuid NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
  origen text NOT NULL CHECK (origen IN ('web', 'apple', 'google', 'regalo')),
  hasta timestamptz,                         -- vacío: para siempre; con fecha: suscripción paga hasta ese día
  cliente text,                              -- ids de Paddle, para el recibo y las devoluciones. No se guarda tarjeta ni correo
  compra text,
  creado timestamptz NOT NULL DEFAULT now(),
  actualizado timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (cuenta_id, origen)
);
ALTER TABLE cuentas ADD COLUMN IF NOT EXISTS compra text;  -- la última compra empezada: con ella «Restaurar» la encuentra aunque se pierda un aviso
