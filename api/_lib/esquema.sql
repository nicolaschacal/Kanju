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
