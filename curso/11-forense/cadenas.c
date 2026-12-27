// Extraer textos de un binario, como la orden strings
#include <ctype.h>
#include <stdio.h>
#define MINIMO 8

int main(int argc, char *argv[]) {
    const char *ruta = argc > 1 ? argv[1] : "evidencia.img";
    FILE *f = fopen(ruta, "rb");
    if (!f) {
        perror(ruta);
        return 1;
    }
    char b[MINIMO];
    int c, n = 0;
    long pos = 0;
    while ((c = fgetc(f)) != EOF) {
        pos++;
        if (isprint(c)) {
            if (n < MINIMO) b[n] = (char)c;
            n++;
            if (n == MINIMO) printf("%6lx: %.*s", (unsigned long)(pos - MINIMO), MINIMO, b);
            else if (n > MINIMO) putchar(c);
        } else {
            if (n >= MINIMO) putchar('\n');
            n = 0;
        }
    }
    if (n >= MINIMO) putchar('\n');
    fclose(f);
    return 0;
}
