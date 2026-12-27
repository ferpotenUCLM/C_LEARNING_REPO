// Volcado hexadecimal, como xxd
// Uso: ./volcado_hex [archivo] [inicio] [bytes]
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    const char *ruta = argc > 1 ? argv[1] : "evidencia.img";
    long inicio = argc > 2 ? strtol(argv[2], NULL, 0) : 4096;
    long quedan = argc > 3 ? strtol(argv[3], NULL, 0) : 96;

    FILE *f = fopen(ruta, "rb");  // solo lectura: la evidencia no se toca
    if (!f) {
        perror(ruta);
        return 1;
    }
    fseek(f, inicio, SEEK_SET);

    unsigned char b[16];
    size_t n;
    while (quedan > 0 && (n = fread(b, 1, 16, f)) > 0) {
        if ((long)n > quedan) n = (size_t)quedan;
        printf("%08lx  ", (unsigned long)inicio);
        for (size_t i = 0; i < 16; i++) {
            if (i < n) printf("%02x ", b[i]);
            else printf("   ");
            if (i == 7) printf(" ");
        }
        printf(" |");
        for (size_t i = 0; i < n; i++) putchar(isprint(b[i]) ? b[i] : '.');
        printf("|\n");
        inicio += (long)n;
        quedan -= (long)n;
    }
    fclose(f);
    return 0;
}
