// switch con números y con letras
// Corregido: se leía un char y se comparaba con 1, pero la tecla 1 es el carácter '1' (código 49).
// Varias etiquetas seguidas comparten el mismo código.
// entrada: 3\n
#include <stdio.h>

int main(void) {
    char dia;

    puts("Día de la semana, del 1 al 7 o de la a a la g:");
    if (scanf(" %c", &dia) != 1) return 1;

    switch (dia) {
        case '1': case 'a': printf("Seleccionaste Lunes\n"); break;
        case '2': case 'b': printf("Seleccionaste Martes\n"); break;
        case '3': case 'c': printf("Seleccionaste Miércoles\n"); break;
        case '4': case 'd': printf("Seleccionaste Jueves\n"); break;
        case '5': case 'e': printf("Seleccionaste Viernes\n"); break;
        case '6': case 'f': printf("Seleccionaste Sábado\n"); break;
        case '7': case 'g': printf("Seleccionaste Domingo\n"); break;
        default: printf("Eso no es un día\n");
    }
    return 0;
}
