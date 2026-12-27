// Contar las aes de un archivo y pasarlo a mayúsculas
// Corregido: al while le faltaban llaves (solo repetía el printf) y contador empezaba sin valor.
#include <ctype.h>
#include <stdio.h>

int main(void) {
    const char *ruta = "aes.txt";
    FILE *fd = fopen(ruta, "w+");  // crear, escribir y leer
    if (fd == NULL) {
        perror(ruta);
        return 1;
    }
    fputs("La casa blanca de Ana\nestaba cerrada\n", fd);
    rewind(fd);

    int letra, contador = 0;
    while ((letra = fgetc(fd)) != EOF) {
        if (tolower(letra) == 'a') contador++;
        putchar(toupper(letra));
    }
    fclose(fd);
    remove(ruta);
    printf("Hay %d aes\n", contador);
    return 0;
}
