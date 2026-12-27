// if / else if: en qué parte sacaste más nota
// Corregido: con un empate siempre decía «trabajo final». Ahora se guarda la mejor y se avisa del empate.
// entrada: 7 8 6 9 9\n
#include <stdio.h>

int main(void) {
    float p1, p2, p3, examen, trabajo;

    printf("Parcial 1, parcial 2, parcial 3, examen final y trabajo final (en orden):\n");
    if (scanf("%f %f %f %f %f", &p1, &p2, &p3, &examen, &trabajo) != 5) return 1;
    printf("La nota final es %.2f\n", (p1 + p2 + p3) / 3 * 0.55 + examen * 0.3 + trabajo * 0.15);

    float mejor = p1;
    if (p2 > mejor) mejor = p2;
    if (p3 > mejor) mejor = p3;
    if (examen > mejor) mejor = examen;
    if (trabajo > mejor) mejor = trabajo;

    int veces = (p1 == mejor) + (p2 == mejor) + (p3 == mejor) + (examen == mejor) + (trabajo == mejor);
    if (veces > 1)
        printf("Hay un empate: sacaste %.2f en %d partes\n", mejor, veces);
    else if (p1 == mejor)
        printf("Tu mejor nota es la del primer parcial\n");
    else if (p2 == mejor)
        printf("Tu mejor nota es la del segundo parcial\n");
    else if (p3 == mejor)
        printf("Tu mejor nota es la del tercer parcial\n");
    else if (examen == mejor)
        printf("Tu mejor nota es la del examen final\n");
    else
        printf("Tu mejor nota es la del trabajo final\n");
    return 0;
}
