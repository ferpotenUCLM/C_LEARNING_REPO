// Trocear una línea con strtok
// strtok escribe \0 sobre los separadores: el texto original se modifica.
#include <stdio.h>
#include <string.h>

int main(void) {
    char linea[] = "2024-10-17;login;fernando;192.168.1.20";
    int n = 0;

    for (char *campo = strtok(linea, ";"); campo; campo = strtok(NULL, ";")) printf("campo %d: %s\n", ++n, campo);
    printf("linea ahora es: %s\n", linea);
    return 0;
}
