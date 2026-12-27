// Leer la cabecera de un ejecutable de Linux (ELF)
// Uso: ./cabecera_elf [programa]. Sin argumentos se analiza a sí mismo.
// salida: variable
#include <stdint.h>
#include <stdio.h>
#include <string.h>

static uint64_t le(const uint8_t *p, int n) {
    uint64_t v = 0;
    for (int i = n - 1; i >= 0; i--) v = v << 8 | p[i];
    return v;
}

int main(int argc, char *argv[]) {
    const char *ruta = argc > 1 ? argv[1] : argv[0];
    uint8_t h[64];
    FILE *f = fopen(ruta, "rb");
    if (!f || fread(h, 1, 64, f) != 64) {
        perror(ruta);
        return 1;
    }
    fclose(f);
    if (memcmp(h, "\x7F" "ELF", 4) != 0) {
        printf("%s no es un ELF\n", ruta);
        return 1;
    }
    unsigned tipo = (unsigned)le(h + 16, 2), maq = (unsigned)le(h + 18, 2);
    printf("%d bits, %s\n", h[4] == 2 ? 64 : 32, h[5] == 1 ? "little endian" : "big endian");
    printf("Tipo: %s. Máquina: %s\n", tipo == 2 ? "ejecutable" : tipo == 3 ? "ejecutable reubicable (PIE) o biblioteca" : "otro", maq == 62 ? "x86-64" : maq == 183 ? "ARM64" : "otra");
    if (h[4] == 2) printf("Entrada: 0x%llx. Secciones: %u\n", (unsigned long long)le(h + 24, 8), (unsigned)le(h + 60, 2));
    return 0;
}
