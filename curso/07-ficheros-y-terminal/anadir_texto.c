// Añadir texto a un archivo con el modo "a"
// Corregido: usaba gets, y cerraba un archivo que podía no haberse abierto.
// entrada: Nota de hoy\n
#include <stdio.h>

int main(void) {
    const char *ruta = "notas.txt";
    char texto[280];

    printf("Introduce el texto:\n");
    if (fgets(texto, sizeof texto, stdin) == NULL) return 1;

    for (int i = 1; i <= 2; i++) {
        FILE *fp = fopen(ruta, "a");
        if (fp == NULL) {
            perror(ruta);
            return 1;
        }
        fprintf(fp, "%d) %s", i, texto);
        fclose(fp);
    }

    FILE *fp = fopen(ruta, "r");
    if (fp == NULL) return 1;
    while (fgets(texto, sizeof texto, fp)) printf("%s", texto);
    fclose(fp);
    remove(ruta);
    return 0;
}
