#!/usr/bin/env bash
# Compila y ejecuta los ejemplos con avisos y sanitizers, y compara su salida con pruebas/.
#   herramientas/probar.sh              comprueba todo
#   herramientas/probar.sh 10-hilos     solo lo que contenga ese texto
#   herramientas/probar.sh --guardar    vuelve a generar las salidas esperadas
set -u
cd "$(dirname "$0")/.."
export guardar=0 base; filtro=""
for a in "$@"; do if [ "$a" = --guardar ]; then guardar=1; else filtro=$a; fi; done
base=$(mktemp -d); trap 'rm -rf "$base"' EXIT
gcc -std=c17 curso/11-forense/crear_evidencia.c -o "$base/crear" && (cd "$base" && ./crear >/dev/null)

uno() {
  local f=$1 id esp src cc san tmp sal cod ent
  id=${f#curso/}; id=${id%.*}; esp=$PWD/pruebas/$id.txt; src=$f
  [ "$id" = 03-funciones/modulo/main ] && src="$f curso/03-funciones/modulo/pila.c"
  case $f in
    *.cpp) cc="g++ -std=c++20";;
    *) cc="gcc -std=c17 -D_GNU_SOURCE";;
  esac
  san=address,undefined
  grep -q 'pthread.h\|<thread>\|<future>' "$f" && san=thread
  grep -q '^// carrera: a propósito' "$f" && san=undefined
  tmp=$(mktemp -d -p "$base"); cp "$base/evidencia.img" "$tmp/"
  if ! $cc -Wall -Wextra -Werror -g -fsanitize=$san $src -o "$tmp/p" -pthread -lm 2>"$tmp/err"; then
    echo "MAL $id no compila"; cat "$tmp/err"; return; fi
  ent=$(sed -n 's|^// entrada: ||p' "$f" | head -1)
  sal=$(cd "$tmp" && printf "$ent" | timeout 30 ./p 2>&1); cod=$?
  if [ $cod -ge 66 ] || grep -q 'Sanitizer\|runtime error' <<<"$sal"; then
    echo "MAL $id termina con código $cod"; head -12 <<<"$sal"; return; fi
  if ! grep -q '^// salida: variable' "$f"; then
    if [ $guardar = 1 ]; then mkdir -p "$(dirname "$esp")"; echo "$sal" >"$esp"
    elif ! diff "$esp" <(echo "$sal") >"$tmp/d"; then echo "MAL $id: salida distinta"; cat "$tmp/d"; return; fi
  fi
  echo "bien $id"
}
export -f uno
res=$(find curso \( -name '*.c' -o -name '*.cpp' \) ! -path '*modulo/pila.c' | grep -- "$filtro" | sort | xargs -P "$(nproc)" -I{} bash -c 'uno "$1"' _ {})
grep -v '^bien ' <<<"$res"
echo "$(grep -c '^bien ' <<<"$res") correctos, $(grep -c '^MAL ' <<<"$res") con problemas"
! grep -q '^MAL ' <<<"$res"
