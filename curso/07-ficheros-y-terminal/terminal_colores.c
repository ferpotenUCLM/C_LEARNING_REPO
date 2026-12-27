// Colores y barra de progreso con secuencias ANSI
// \033[31m cambia a rojo, \033[0m restaura y \r vuelve al principio de la línea.
#include <stdio.h>

int main(void) {
    for (int c = 31; c <= 36; c++) printf("\033[%dmcolor %d\033[0m ", c, c);
    printf("\n");
    for (int p = 0; p <= 100; p += 25) {
        printf("\r[");
        for (int i = 0; i < 20; i++) putchar(i < p / 5 ? '#' : '.');
        printf("] %3d %%", p);
        fflush(stdout);  // sin \n, la salida se queda en el búfer
    }
    printf("\n");
    return 0;
}
