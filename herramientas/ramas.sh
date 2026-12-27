#!/usr/bin/env bash
# Actualiza las ramas tema/... a partir de main: cada una guarda solo su área.
# Uso: herramientas/ramas.sh           crea o actualiza las ramas en local
#      herramientas/ramas.sh --subir   y además las sube a origin
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
base=$(git rev-parse main)
export GIT_INDEX_FILE
GIT_INDEX_FILE=$(mktemp -u)
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
ramas=()
for dir in curso/*/; do
    area=$(basename "$dir")
    rama="tema/$area"
    rm -f "$GIT_INDEX_FILE"
    git read-tree --empty
    git ls-tree -r "$base" -- "curso/$area" "pruebas/$area" herramientas/probar.sh .gitignore | git update-index --index-info
    titulo=$(grep -m1 "(curso/$area)" README.md | sed -E 's/^\| *\[([^]]+)\].*/\1/')
    leeme=$(printf '# %s\n\nEsta rama contiene solo esta área del curso. El curso completo, con la web interactiva, está en la rama [main](https://github.com/ferpotenUCLM/C_LEARNING_REPO).\n\nPara compilar y probar todos los ejemplos: `herramientas/probar.sh`\n' "$titulo" | git hash-object -w --stdin)
    git update-index --add --cacheinfo "100644,$leeme,README.md"
    arbol=$(git write-tree)
    padres=()
    # una rama que ya existe avanza sin reescribir su historia
    viejo=$(git rev-parse -q --verify "refs/heads/$rama" || git rev-parse -q --verify "refs/remotes/origin/$rama" || true)
    if [ -n "$viejo" ]; then
        if [ "$(git rev-parse "$viejo^{tree}")" = "$arbol" ]; then  # sin cambios
            continue
        fi
        padres+=(-p "$viejo")
    fi
    if [ -z "$viejo" ] || ! git merge-base --is-ancestor "$base" "$viejo"; then
        padres+=(-p "$base")
    fi
    nuevo=$(git commit-tree "$arbol" "${padres[@]}" -m "Solo el área $area")
    git update-ref "refs/heads/$rama" "$nuevo"
    ramas+=("$rama")
    echo "$rama"
done
if [ "${1:-}" = "--subir" ] && [ ${#ramas[@]} -gt 0 ]; then
    git push origin "${ramas[@]}"
fi
