// Las cuatro operaciones con decimales
// Corregido: comprueba el divisor antes de dividir.
// entrada: 7 2\n
#include <stdio.h>

int main(void) {
    float a = 0, b = 0;

    printf("Introduce 2 números:\n");
    if (scanf("%f %f", &a, &b) != 2) return 1;

    printf("suma: %.2f, resta: %.2f, multiplicación: %.2f\n", a + b, a - b, a * b);
    if (b != 0)
        printf("división: %.2f\n", a / b);
    else
        printf("No se puede dividir entre 0\n");
    return 0;
}
