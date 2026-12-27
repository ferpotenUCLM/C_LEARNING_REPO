// De años a meses, semanas, días y horas
// Corregido: un mes no son 4 semanas exactas (así un año salía de 336 días). Se parte de los días del año.
// entrada: 2\n
#include <stdio.h>

int main(void) {
    double anos;

    printf("Introduce la cantidad de años:\n");
    if (scanf("%lf", &anos) != 1) return 1;

    double dias = anos * 365;
    printf("años: %.2f meses: %.2f semanas: %.2f días: %.2f horas: %.2f\n", anos, anos * 12, dias / 7, dias, dias * 24);
    return 0;
}
