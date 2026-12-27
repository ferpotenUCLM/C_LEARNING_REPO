// Hasta dónde llega cada tipo
// Los unsigned dan la vuelta al pasarse. En los tipos con signo, pasarse es comportamiento indefinido.
#include <limits.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    printf("char          %d a %d\n", CHAR_MIN, CHAR_MAX);
    printf("short         %d a %d\n", SHRT_MIN, SHRT_MAX);
    printf("int           %d a %d\n", INT_MIN, INT_MAX);
    printf("unsigned int  0 a %u\n", UINT_MAX);
    printf("long          %ld a %ld\n", LONG_MIN, LONG_MAX);

    uint8_t contador = 255;
    contador++;  // definido: vuelve a 0
    printf("uint8_t 255 + 1 = %d\n", contador);

    int a = INT_MAX;
    if (a > INT_MAX - 1) printf("Sumar 1 a INT_MAX se saldría: se comprueba antes, no después\n");
    return 0;
}
