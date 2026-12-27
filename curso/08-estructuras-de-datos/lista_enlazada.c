// Lista enlazada: insertar, borrar, invertir y liberar
#include <stdio.h>
#include <stdlib.h>

typedef struct nodo { int valor; struct nodo *sig; } nodo;

static void insertar_ordenado(nodo **l, int v) {
    while (*l && (*l)->valor < v) l = &(*l)->sig;  // l apunta al enlace que hay que cambiar
    nodo *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->valor = v;
    n->sig = *l;
    *l = n;
}

static int borrar(nodo **l, int v) {
    while (*l && (*l)->valor != v) l = &(*l)->sig;
    if (!*l) return 0;
    nodo *fuera = *l;
    *l = fuera->sig;
    free(fuera);
    return 1;
}

static nodo *invertir(nodo *l) {
    nodo *ant = NULL;
    while (l) {
        nodo *sig = l->sig;
        l->sig = ant;
        ant = l;
        l = sig;
    }
    return ant;
}

static void mostrar(const nodo *l) {
    for (; l; l = l->sig) printf("%d -> ", l->valor);
    printf("NULL\n");
}

int main(void) {
    nodo *l = NULL;
    int v[] = {30, 10, 50, 20, 40};
    for (int i = 0; i < 5; i++) insertar_ordenado(&l, v[i]);
    mostrar(l);
    borrar(&l, 10);
    borrar(&l, 30);
    mostrar(l);
    l = invertir(l);
    mostrar(l);
    while (l) {
        nodo *s = l->sig;  // guardar antes de liberar
        free(l);
        l = s;
    }
    return 0;
}
