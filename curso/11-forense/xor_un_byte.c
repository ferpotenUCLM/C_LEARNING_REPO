// Descubrir una clave XOR de un byte probando las 256
// Gana la clave que produce más letras y espacios.
#include <ctype.h>
#include <stdio.h>

int main(void) {
    unsigned char c[29];
    FILE *f = fopen("evidencia.img", "rb");
    if (!f) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    fseek(f, 48 * 512L, SEEK_SET);
    size_t n = fread(c, 1, sizeof c, f);
    fclose(f);

    int mejor = 0, puntos_mejor = -1;
    for (int k = 0; k < 256; k++) {
        int p = 0;
        for (size_t i = 0; i < n; i++) {
            int x = c[i] ^ k;
            if (islower(x) || x == ' ') p += 2;
            else if (!isprint(x)) p -= 5;
        }
        if (p > puntos_mejor) {
            puntos_mejor = p;
            mejor = k;
        }
    }
    printf("Clave 0x%02X: ", mejor);
    for (size_t i = 0; i < n; i++) putchar(c[i] ^ mejor);
    printf("\n");
    return 0;
}
