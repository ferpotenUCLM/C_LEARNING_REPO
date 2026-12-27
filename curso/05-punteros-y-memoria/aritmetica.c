// Aritmética de punteros
// p + 1 avanza un elemento, no un byte. v[i] es exactamente *(v + i).
#include <stdio.h>

int main(void) {
    int v[] = {10, 20, 30, 40, 50};
    int *ini = v, *fin = v + 5;  // fin apunta justo detrás: se compara, no se lee

    for (int *p = ini; p < fin; p++) printf("v[%ld] = %d\n", (long)(p - ini), *p);
    printf("*(v + 3) = %d, 3[v] = %d\n", *(v + 3), 3 [v]);
    printf("p + 1 avanza %ld bytes\n", (long)((char *)(ini + 1) - (char *)ini));
    return 0;
}
