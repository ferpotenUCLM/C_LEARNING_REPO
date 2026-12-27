// Montículo binario: cola de prioridad en un array
// Hijos de i: 2i+1 y 2i+2. El menor siempre está en la posición 0.
#include <stdio.h>

static int m[32], n;

static void cambiar(int a, int b) { int t = m[a]; m[a] = m[b]; m[b] = t; }

static void meter(int v) {
    int i = n++;
    m[i] = v;
    while (i > 0 && m[(i - 1) / 2] > m[i]) {
        cambiar(i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}

static int sacar(void) {
    int r = m[0];
    m[0] = m[--n];
    for (int i = 0;;) {
        int menor = i, a = 2 * i + 1, b = a + 1;
        if (a < n && m[a] < m[menor]) menor = a;
        if (b < n && m[b] < m[menor]) menor = b;
        if (menor == i) return r;
        cambiar(i, menor);
        i = menor;
    }
}

int main(void) {
    int v[] = {9, 4, 7, 1, 8, 2};
    for (int i = 0; i < 6; i++) meter(v[i]);
    while (n) printf("%d ", sacar());
    printf("\n");
    return 0;
}
