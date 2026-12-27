// Leer un archivo carácter a carácter
// Uso: ./leer_archivo [archivo]
// Corregido: fgetc devuelve int, no char. Con char, un byte 0xFF se confunde con EOF.
// Reúne dos versiones iguales: leerarchivo.c y leeyendoconargumentos.c (que no usaba sus argumentos).
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char **argv) {
    const char *nombre = argc > 1 ? argv[1] : "prueba.txt";

    if (argc == 1) {  // sin argumentos, crea un archivo de ejemplo
        FILE *w = fopen(nombre, "w");
        if (!w) return EXIT_FAILURE;
        fputs("Primera línea\nSegunda línea\n", w);
        fclose(w);
    }

    FILE *fp = fopen(nombre, "r");
    if (fp == NULL) {
        perror(nombre);
        exit(EXIT_FAILURE);
    }
    printf("El contenido de %s es:\n", nombre);
    int ch;
    while ((ch = fgetc(fp)) != EOF) putchar(ch);
    fclose(fp);
    return 0;
}
