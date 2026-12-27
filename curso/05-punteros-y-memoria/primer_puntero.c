// El primer puntero
// Un puntero es una variable que guarda la dirección de otra. & pide la dirección y * la sigue.
#include <stdio.h>

static void intercambiar(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 10, y = 20;
    int *p = &x;

    printf("x vale %d y *p vale %d\n", x, *p);
    *p = 99;  // cambia x
    printf("Ahora x vale %d\n", x);
    p = &y;  // p apunta a otra variable
    printf("*p vale %d\n", *p);
    intercambiar(&x, &y);
    printf("Tras intercambiar: x = %d, y = %d\n", x, y);
    return 0;
}
