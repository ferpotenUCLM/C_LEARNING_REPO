// Argumentos del programa: argc y argv
// ./argumentos 3 4 5   suma los números. strtol avisa si algo no es un número; atoi no.
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    long suma = 0;
    printf("Recibo %d argumentos además del nombre\n", argc - 1);
    for (int i = 1; i < argc; i++) {
        char *fin;
        long v = strtol(argv[i], &fin, 10);
        if (*fin != '\0' || fin == argv[i]) {
            printf("«%s» no es un número\n", argv[i]);
            continue;
        }
        suma += v;
    }
    printf("Suma: %ld\n", suma);
    return 0;
}
