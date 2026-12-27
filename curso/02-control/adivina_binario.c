// Adivinar un número del 1 al 100 en 7 intentos como mucho
// Cada pregunta descarta la mitad: 2 elevado a 7 es 128, más que 100.
#include <stdio.h>

int main(void) {
    int secreto = 73, bajo = 1, alto = 100, intentos = 0, medio;

    do {
        medio = bajo + (alto - bajo) / 2;
        intentos++;
        printf("Intento %d: ¿%d? ", intentos, medio);
        if (medio < secreto) {
            printf("Más alto\n");
            bajo = medio + 1;
        } else if (medio > secreto) {
            printf("Más bajo\n");
            alto = medio - 1;
        }
    } while (medio != secreto);
    printf("¡Acierto en %d intentos!\n", intentos);
    return 0;
}
