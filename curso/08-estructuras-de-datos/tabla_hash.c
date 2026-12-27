// Tabla hash con listas: contar palabras
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define CUBOS 16

typedef struct entrada { char clave[20]; int veces; struct entrada *sig; } entrada;

static unsigned hash(const char *s) {  // FNV-1a
    unsigned h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h;
}

static void contar(entrada *t[], const char *clave) {
    entrada **e = &t[hash(clave) % CUBOS];
    while (*e && strcmp((*e)->clave, clave)) e = &(*e)->sig;
    if (!*e) {
        *e = calloc(1, sizeof **e);
        if (!*e) exit(1);
        snprintf((*e)->clave, sizeof (*e)->clave, "%s", clave);
    }
    (*e)->veces++;
}

int main(void) {
    entrada *t[CUBOS] = {0};
    char texto[] = "el hilo a espera al hilo b y el hilo b espera al hilo a";
    for (char *p = strtok(texto, " "); p; p = strtok(NULL, " ")) contar(t, p);
    for (int i = 0; i < CUBOS; i++) {
        for (entrada *e = t[i]; e;) {
            entrada *s = e->sig;
            printf("cubo %2d: %-7s %d\n", i, e->clave, e->veces);
            free(e);
            e = s;
        }
    }
    return 0;
}
