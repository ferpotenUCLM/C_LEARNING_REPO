// Asignación simple, encadenada y compuesta
// d += 3 es lo mismo que d = d + 3.
#include <stdio.h>

int main(void) {
    int a, b, c, d, e;

    a = b = c = 20;  // se asigna de derecha a izquierda
    d = a;
    d = d + 3;
    d += 3;  // igual que la línea anterior
    e = d;
    e -= 13;
    d *= 2;
    d /= 2;

    printf("Valor de a, b, c: %d %d %d\n", a, b, c);
    printf("Valor de d: %d\n", d);
    printf("Valor de e: %d\n", e);
    return 0;
}
