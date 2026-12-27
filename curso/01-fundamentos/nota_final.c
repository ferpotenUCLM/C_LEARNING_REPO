// Nota final con pesos: 55 % parciales, 30 % examen, 15 % trabajo
// entrada: 7 8 6 9 10\n
#include <stdio.h>

int main(void) {
    float p1, p2, p3, examen, trabajo;

    printf("Parcial 1, parcial 2, parcial 3, examen final y trabajo final (en orden):\n");
    if (scanf("%f %f %f %f %f", &p1, &p2, &p3, &examen, &trabajo) != 5) return 1;

    double nota = (p1 + p2 + p3) / 3 * 0.55 + examen * 0.30 + trabajo * 0.15;
    printf("La nota final es %.2f\n", nota);
    return 0;
}
