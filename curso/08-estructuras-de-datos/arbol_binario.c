// Árbol binario de búsqueda: a la izquierda los menores, a la derecha los mayores
#include <stdio.h>
#include <stdlib.h>

typedef struct nodo { int v; struct nodo *izq, *der; } nodo;

static nodo *insertar(nodo *a, int v) {
    if (!a) {
        nodo *n = calloc(1, sizeof *n);
        if (!n) exit(1);
        n->v = v;
        return n;
    }
    if (v < a->v) a->izq = insertar(a->izq, v);
    else if (v > a->v) a->der = insertar(a->der, v);
    return a;
}

static nodo *borrar(nodo *a, int v) {
    if (!a) return NULL;
    if (v < a->v) a->izq = borrar(a->izq, v);
    else if (v > a->v) a->der = borrar(a->der, v);
    else if (a->izq && a->der) {  // dos hijos: sube el menor de la derecha
        nodo *m = a->der;
        while (m->izq) m = m->izq;
        a->v = m->v;
        a->der = borrar(a->der, m->v);
    } else {
        nodo *hijo = a->izq ? a->izq : a->der;
        free(a);
        return hijo;
    }
    return a;
}

static void en_orden(const nodo *a) {
    if (!a) return;
    en_orden(a->izq);
    printf("%d ", a->v);
    en_orden(a->der);
}
static void pre_orden(const nodo *a) {
    if (!a) return;
    printf("%d ", a->v);
    pre_orden(a->izq);
    pre_orden(a->der);
}
static int altura(const nodo *a) {
    if (!a) return 0;
    int i = altura(a->izq), d = altura(a->der);
    return 1 + (i > d ? i : d);
}
static void liberar(nodo *a) {
    if (!a) return;
    liberar(a->izq);
    liberar(a->der);
    free(a);  // primero los hijos, después el padre
}

int main(void) {
    int v[] = {50, 30, 70, 20, 40, 60, 80, 35};
    nodo *a = NULL;
    for (int i = 0; i < 8; i++) a = insertar(a, v[i]);
    printf("En orden:  "); en_orden(a);
    printf("\nPreorden:  "); pre_orden(a);
    printf("\nAltura: %d\n", altura(a));
    a = borrar(a, 30);
    printf("Sin el 30: "); en_orden(a);
    printf("\n");
    liberar(a);
    return 0;
}
