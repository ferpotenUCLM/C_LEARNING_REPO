// const y punteros: se lee de derecha a izquierda
#include <stdio.h>

static size_t longitud(const char *s) {  // promete no modificar el texto
    const char *p = s;
    while (*p) p++;
    return (size_t)(p - s);
}

int main(void) {
    int a = 1, b = 2;
    const int *lee = &a;   // puntero a int constante: puedo cambiar lee, no *lee
    int *const fijo = &a;  // puntero constante a int: puedo cambiar *fijo, no fijo

    lee = &b;
    *fijo = 7;
    printf("*lee = %d, a = %d, longitud = %zu\n", *lee, a, longitud("constante"));
    return 0;
}
