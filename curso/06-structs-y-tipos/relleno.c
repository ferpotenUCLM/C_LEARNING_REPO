// Alineación y relleno: el orden de los campos cambia el tamaño
#include <stddef.h>
#include <stdio.h>

struct desordenada { char a; double b; char c; int d; };
struct ordenada { double b; int d; char a; char c; };

int main(void) {
    struct desordenada x;
    struct ordenada y;
    printf("Suma de los campos: %zu bytes\n", sizeof x.a + sizeof x.b + sizeof x.c + sizeof x.d);
    printf("desordenada: %zu bytes (b empieza en %ld, d en %ld)\n", sizeof x, (long)((char *)&x.b - (char *)&x), (long)((char *)&x.d - (char *)&x));
    printf("ordenada:    %zu bytes\n", sizeof y);
    return 0;
}
