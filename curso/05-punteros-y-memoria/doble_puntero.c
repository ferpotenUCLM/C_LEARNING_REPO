// Puntero a puntero: para que una función cambie un puntero nuestro
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int duplicar(const char *texto, char **salida) {
    char *copia = malloc(strlen(texto) + 1);
    if (!copia) return 0;
    strcpy(copia, texto);
    *salida = copia;  // modifica el puntero de main
    return 1;
}

int main(void) {
    char *t = NULL;
    if (!duplicar("memoria nueva", &t)) return 1;
    t[0] = 'M';
    printf("%s\n", t);
    free(t);
    return 0;
}
