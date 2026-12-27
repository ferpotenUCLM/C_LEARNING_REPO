// Áreas de círculo, triángulo y cuadrado
// entrada: 2\n3 4\n5\n
#include <stdio.h>
#define PI 3.1416

int main(void) {
    float radio, base, altura, lado;

    printf("Radio del círculo:\n");
    if (scanf("%f", &radio) != 1) return 1;
    printf("El área del círculo es %.2f\n", PI * (radio * radio));

    printf("Base y altura del triángulo:\n");
    if (scanf("%f %f", &base, &altura) != 2) return 1;
    printf("El área del triángulo es %.2f\n", (base * altura) / 2);

    printf("Lado del cuadrado:\n");
    if (scanf("%f", &lado) != 1) return 1;
    printf("El área del cuadrado es %.2f\n", lado * lado);
    return 0;
}
