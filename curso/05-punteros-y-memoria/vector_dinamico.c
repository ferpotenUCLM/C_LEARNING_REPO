// Un vector que crece solo
// Duplicar la capacidad hace que añadir cueste, de media, un tiempo constante.
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *datos;
    size_t n, capacidad;
} vector;

static int anadir(vector *v, int x) {
    if (v->n == v->capacidad) {
        size_t nueva = v->capacidad ? v->capacidad * 2 : 1;
        int *d = realloc(v->datos, nueva * sizeof *d);
        if (!d) return 0;
        printf("  capacidad %zu -> %zu\n", v->capacidad, nueva);
        v->datos = d;
        v->capacidad = nueva;
    }
    v->datos[v->n++] = x;
    return 1;
}

int main(void) {
    vector v = {0};
    for (int i = 0; i < 9; i++) anadir(&v, i * 3);
    for (size_t i = 0; i < v.n; i++) printf("%d ", v.datos[i]);
    printf("\n%zu elementos, capacidad %zu\n", v.n, v.capacidad);
    free(v.datos);
    return 0;
}
