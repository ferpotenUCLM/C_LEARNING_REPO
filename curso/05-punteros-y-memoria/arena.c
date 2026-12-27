// Asignador en arena: reservar es mover un índice y liberar es ponerlo a cero
// Se usa en compiladores, videojuegos y servidores para miles de objetos que mueren a la vez.
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    uint8_t *base;
    size_t usado, total;
} arena;

static void *pedir(arena *a, size_t n) {
    size_t ini = (a->usado + 15) & ~(size_t)15;  // alinea a 16
    if (ini > a->total || n > a->total - ini) return NULL;
    a->usado = ini + n;
    return a->base + ini;
}

int main(void) {
    arena a = {malloc(1024), 0, 1024};
    if (!a.base) return 1;

    int *n = pedir(&a, 10 * sizeof *n);
    char *t = pedir(&a, 5);
    double *d = pedir(&a, sizeof *d);
    n[9] = 9;
    t[0] = 'a';
    *d = 2.5;
    printf("%d %c %.1f. Usados: %zu de %zu\n", n[9], t[0], *d, a.usado, a.total);
    printf("Pedir 2000: %s\n", pedir(&a, 2000) ? "sí" : "no cabe");
    a.usado = 0;  // adiós a todo de golpe
    free(a.base);
    return 0;
}
