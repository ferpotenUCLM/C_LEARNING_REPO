// Matrices: arrays de arrays
// En memoria las filas van seguidas. Por eso la función necesita saber cuántas columnas hay.
#include <stdio.h>
#define COL 3

static void trasponer(int m[][COL], int filas) {
    for (int i = 0; i < filas; i++)
        for (int j = i + 1; j < COL; j++) {
            int t = m[i][j];
            m[i][j] = m[j][i];
            m[j][i] = t;
        }
}

int main(void) {
    int m[3][COL] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};

    trasponer(m, 3);
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < COL; j++) printf("%3d", m[i][j]);
        printf("\n");
    }
    printf("m[1][2] está a %ld enteros del principio\n", (long)(&m[1][2] - &m[0][0]));
    return 0;
}
