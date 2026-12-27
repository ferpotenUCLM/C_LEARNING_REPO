// Ordenación por inserción y búsqueda binaria
#include <stdio.h>

static void ordenar(int v[], int n) {
    for (int i = 1; i < n; i++) {
        int x = v[i], j = i - 1;
        while (j >= 0 && v[j] > x) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = x;
    }
}

static int buscar(const int v[], int n, int x) {
    int bajo = 0, alto = n - 1;
    while (bajo <= alto) {
        int medio = bajo + (alto - bajo) / 2;
        if (v[medio] == x) return medio;
        if (v[medio] < x) bajo = medio + 1;
        else alto = medio - 1;
    }
    return -1;
}

int main(void) {
    int v[] = {37, 4, 91, 12, 58, 23, 70, 8};
    int n = sizeof v / sizeof v[0];

    ordenar(v, n);
    for (int i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\nEl 58 está en la posición %d y el 60 en la %d\n", buscar(v, n, 58), buscar(v, n, 60));
    return 0;
}
