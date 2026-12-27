// Implementación: aquí, y solo aquí, se conocen los campos de struct pila.
#include "pila.h"

#include <stdlib.h>

struct pila {
    int *datos;
    int n, capacidad;
};

pila *pila_crear(void) { return calloc(1, sizeof(pila)); }

static bool crecer(pila *p) {  // static: invisible fuera de este archivo
    int nueva = p->capacidad ? p->capacidad * 2 : 4;
    int *d = realloc(p->datos, nueva * sizeof *d);
    if (!d) return false;
    p->datos = d;
    p->capacidad = nueva;
    return true;
}

bool pila_meter(pila *p, int valor) {
    if (p->n == p->capacidad && !crecer(p)) return false;
    p->datos[p->n++] = valor;
    return true;
}

bool pila_sacar(pila *p, int *valor) {
    if (p->n == 0) return false;
    *valor = p->datos[--p->n];
    return true;
}

int pila_tamano(const pila *p) { return p->n; }

void pila_destruir(pila *p) {
    if (!p) return;
    free(p->datos);
    free(p);
}
