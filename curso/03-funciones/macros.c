// Macros: sustitución de texto antes de compilar
// Regla: paréntesis en cada parámetro y en el conjunto.
#include <stdio.h>

#define DOBLE_MAL(x) x * 2
#define DOBLE(x) ((x) * 2)
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define N_ELEM(v) (sizeof(v) / sizeof((v)[0]))
#define MOSTRAR(e) printf(#e " = %d\n", (e))  // # convierte el argumento en texto
#define UNIR(a, b) a##b                       // ## pega dos trozos

#ifdef DEPURAR
#define TRAZA(...) fprintf(stderr, __VA_ARGS__)
#else
#define TRAZA(...) ((void)0)
#endif

int main(void) {
    int v[] = {4, 8, 15, 16, 23, 42};
    int xy = 7;

    printf("DOBLE_MAL(3 + 1) = %d porque queda 3 + 1 * 2\n", DOBLE_MAL(3 + 1));
    printf("DOBLE(3 + 1) = %d\n", DOBLE(3 + 1));
    MOSTRAR(MAX(v[1], v[2]));
    MOSTRAR(UNIR(x, y));
    printf("El array tiene %zu elementos\n", N_ELEM(v));

    int i = 5, j = 3;
    int m = MAX(i++, j);  // i++ aparece dos veces en el texto y se ejecuta dos veces
    printf("m = %d, i = %d (esperabas 6)\n", m, i);
    TRAZA("compila con -DDEPURAR para verme\n");
    return 0;
}
