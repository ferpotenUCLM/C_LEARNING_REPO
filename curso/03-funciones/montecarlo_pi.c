// Estimar pi lanzando dardos al azar
// La fracción que cae dentro del cuarto de círculo se acerca a pi/4.
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int dentro = 0;

    srand(2024);
    for (int n = 1; n <= 100000; n++) {
        double x = (double)rand() / RAND_MAX, y = (double)rand() / RAND_MAX;
        if (x * x + y * y <= 1) dentro++;
        if (n == 100 || n == 1000 || n == 10000 || n == 100000) printf("%6d dardos: pi = %.4f\n", n, 4.0 * dentro / n);
    }
    return 0;
}
