// Programa en varios archivos: main.c usa pila.h sin saber cómo está hecha pila.c
// Compilar a mano: gcc -c main.c pila.c && gcc main.o pila.o -o modulo
#include <stdio.h>

#include "pila.h"

int main(void) {
    pila *p = pila_crear();
    if (!p) return 1;

    for (int i = 1; i <= 6; i++) pila_meter(p, i * i);
    printf("Tamaño: %d\n", pila_tamano(p));

    int v;
    while (pila_sacar(p, &v)) printf("%d ", v);
    printf("\n");
    pila_destruir(p);
    return 0;
}
