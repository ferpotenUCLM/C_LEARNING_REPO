// Código genérico con void *
// Un void * apunta a cualquier cosa, pero hay que decir cuántos bytes ocupa.
#include <stdio.h>
#include <string.h>

static void intercambiar(void *a, void *b, size_t n) {
    unsigned char t[64];
    if (n > sizeof t) return;
    memcpy(t, a, n);
    memcpy(a, b, n);
    memcpy(b, t, n);
}

int main(void) {
    int x = 1, y = 2;
    double p = 1.5, q = 2.5;
    intercambiar(&x, &y, sizeof x);
    intercambiar(&p, &q, sizeof p);
    printf("%d %d %.1f %.1f\n", x, y, p, q);
    return 0;
}
