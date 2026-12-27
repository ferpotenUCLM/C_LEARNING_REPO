// Área del trapecio: ((base mayor + base menor) / 2) * altura
// Corregido: las bases se suman. Antes se multiplicaban y el área salía mal.
// entrada: 6 4 3\n
#include <stdio.h>

int main(void) {
    float mayor, menor, altura;

    printf("Base mayor, base menor y altura:\n");
    if (scanf("%f %f %f", &mayor, &menor, &altura) != 3) return 1;

    float area = (mayor + menor) / 2 * altura;
    printf("Bases %.2f y %.2f, altura %.2f: el área es %.2f\n", mayor, menor, altura, area);
    return 0;
}
