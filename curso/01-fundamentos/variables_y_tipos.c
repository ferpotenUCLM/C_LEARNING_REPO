// Variables y tipos
// Cada tipo reserva un número de bytes y printf necesita el formato que le corresponde.
#include <stdbool.h>
#include <stdio.h>

#define PI 3.1416  // macro: el preprocesador la sustituye antes de compilar

int y = 5;  // variable global: visible en todo el archivo

int main(void) {
    int a = 1;
    char letra = 'D';
    float c = 1.5f;
    bool d = true;
    double e = 1.55555555555555;
    short f = 2;
    unsigned int o = 123;  // solo positivos
    long g = 12000000000L;

    printf("int      %d  (%zu bytes)\n", a, sizeof a);
    printf("char     %c  (%zu byte)\n", letra, sizeof letra);
    printf("float    %f  (%zu bytes)\n", c, sizeof c);
    printf("bool     %d  (%zu byte)\n", d, sizeof d);
    printf("double   %.14f  (%zu bytes)\n", e, sizeof e);
    printf("short    %d  (%zu bytes)\n", f, sizeof f);
    printf("unsigned %u  (%zu bytes)\n", o, sizeof o);
    printf("long     %ld  (%zu bytes)\n", g, sizeof g);
    printf("global y = %d, PI = %.4f\n", y, PI);
    return 0;
}
