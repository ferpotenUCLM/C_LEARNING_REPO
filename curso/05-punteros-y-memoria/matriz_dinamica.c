// Matriz dinámica en un solo bloque
// Una sola reserva: se libera de una vez y las filas quedan juntas en la caché.
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int filas = 3, col = 4;
    int *m = calloc((size_t)filas * col, sizeof *m);
    if (!m) return 1;

    for (int i = 0; i < filas; i++)
        for (int j = 0; j < col; j++) m[i * col + j] = i * 10 + j;
    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < col; j++) printf("%3d", m[i * col + j]);
        printf("\n");
    }
    free(m);
    return 0;
}
