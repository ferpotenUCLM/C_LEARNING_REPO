// Árbol AVL: se equilibra solo con rotaciones
// Insertar 1, 2, 3... en un árbol normal da una lista de altura n. En un AVL, altura log2(n).
#include <stdio.h>
#include <stdlib.h>

typedef struct nodo { int v, h; struct nodo *izq, *der; } nodo;

static int h(const nodo *a) { return a ? a->h : 0; }
static void medir(nodo *a) { a->h = 1 + (h(a->izq) > h(a->der) ? h(a->izq) : h(a->der)); }

static nodo *rotar_der(nodo *a) {
    nodo *b = a->izq;
    a->izq = b->der;
    b->der = a;
    medir(a);
    medir(b);
    return b;
}
static nodo *rotar_izq(nodo *a) {
    nodo *b = a->der;
    a->der = b->izq;
    b->izq = a;
    medir(a);
    medir(b);
    return b;
}

static nodo *insertar(nodo *a, int v) {
    if (!a) {
        nodo *n = calloc(1, sizeof *n);
        if (!n) exit(1);
        n->v = v;
        n->h = 1;
        return n;
    }
    if (v < a->v) a->izq = insertar(a->izq, v);
    else if (v > a->v) a->der = insertar(a->der, v);
    else return a;
    medir(a);
    int eq = h(a->izq) - h(a->der);
    if (eq > 1) {
        if (v > a->izq->v) a->izq = rotar_izq(a->izq);  // caso izquierda-derecha
        return rotar_der(a);
    }
    if (eq < -1) {
        if (v < a->der->v) a->der = rotar_der(a->der);  // caso derecha-izquierda
        return rotar_izq(a);
    }
    return a;
}

static void dibujar(const nodo *a, int sangria) {
    if (!a) return;
    dibujar(a->der, sangria + 4);
    printf("%*d\n", sangria + 2, a->v);
    dibujar(a->izq, sangria + 4);
}
static void liberar(nodo *a) {
    if (a) { liberar(a->izq); liberar(a->der); free(a); }
}

int main(void) {
    nodo *a = NULL;
    for (int i = 1; i <= 15; i++) a = insertar(a, i);
    dibujar(a, 0);
    printf("15 datos ya ordenados y altura %d\n", a->h);
    liberar(a);
    return 0;
}
