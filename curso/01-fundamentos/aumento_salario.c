// Aumento del 10 % en un salario
// Corregido: un array ya es una dirección, así que scanf("%s", nombre) va sin &. El 39 evita desbordarlo.
// entrada: Ana 1500\n
#include <stdio.h>

int main(void) {
    float salario;
    char nombre[40];

    printf("Nombre y salario del trabajador:\n");
    if (scanf("%39s %f", nombre, &salario) != 2) return 1;

    float nuevo = 1.1f * salario;
    printf("%s cobraba %.2f, con el aumento cobra %.2f, total aumentado: %.2f\n", nombre, salario, nuevo, nuevo - salario);
    return 0;
}
