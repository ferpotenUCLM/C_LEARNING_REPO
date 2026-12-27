// Copiar una línea del teclado a un archivo, carácter a carácter
// Corregido: se llamaba a fclose aunque fopen hubiera fallado, y letra era char en vez de int.
// entrada: guardar esto\n
#include <stdio.h>

int main(void) {
    const char *ruta = "caracteres.txt";
    FILE *fp = fopen(ruta, "a");  // "a": añade al final, y crea el archivo si no existe
    if (fp == NULL) {
        perror(ruta);
        return 1;
    }
    int letra, n = 0;
    while ((letra = getchar()) != '\n' && letra != EOF) {
        fputc(letra, fp);
        n++;
    }
    fclose(fp);
    printf("Escritos %d caracteres en %s\n", n, ruta);
    remove(ruta);
    return 0;
}
