// Recursión: una función que se llama a sí misma
// Hace falta un caso base que pare y que cada llamada se acerque a él.
#include <stdio.h>

unsigned long factorial(int n) {
    if (n <= 1) return 1;  // caso base
    return n * factorial(n - 1);
}

int mcd(int a, int b) { return b == 0 ? a : mcd(b, a % b); }

void hanoi(int n, char de, char a, char aux, int *pasos) {
    if (n == 0) return;
    hanoi(n - 1, de, aux, a, pasos);
    (*pasos)++;
    printf("%2d. disco %d: %c -> %c\n", *pasos, n, de, a);
    hanoi(n - 1, aux, a, de, pasos);
}

int main(void) {
    int pasos = 0;
    printf("10! = %lu\nmcd(48, 36) = %d\n", factorial(10), mcd(48, 36));
    hanoi(3, 'A', 'C', 'B', &pasos);
    return 0;
}
