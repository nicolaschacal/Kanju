# Deja las fotos de la prueba, muy chicas y en base64, en el registro de GitHub: así se pueden mirar sin bajar los archivos
for f in $(find fotos -name '*.png' | sort); do
  j=/tmp/chica.jpg
  if command -v sips >/dev/null; then sips -Z 560 -s format jpeg -s formatOptions 35 "$f" --out $j >/dev/null; else convert "$f" -resize 560x560 -quality 35 $j; fi
  echo "FOTO $f $(base64 < $j | tr -d '\n')"
done
