// Punteros a función: elegir qué función llamar mientras el programa corre
#include <stdio.h>
#include <stdlib.h>

static double sumar(double a, double b) { return a + b; }
static double restar(double a, double b) { return a - b; }
static double multiplicar(double a, double b) { return a * b; }

typedef double (*operacion)(double, double);

static int ascendente(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);  // x - y podría desbordarse
}

int main(void) {
    const char *nombre[] = {"suma", "resta", "producto"};
    operacion tabla[] = {sumar, restar, multiplicar};

    for (int i = 0; i < 3; i++) printf("%s: %.1f\n", nombre[i], tabla[i](8, 2));

    int v[] = {42, 7, 19, 3, 25};
    qsort(v, 5, sizeof v[0], ascendente);  // qsort llama a nuestra función
    for (int i = 0; i < 5; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}
