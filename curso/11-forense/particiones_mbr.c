// Leer la tabla de particiones del sector 0 (MBR)
// Los números vienen en little endian y sin alinear: se montan byte a byte.
#include <stdint.h>
#include <stdio.h>

static uint32_t leer32(const uint8_t *p) { return (uint32_t)p[0] | (uint32_t)p[1] << 8 | (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24; }

int main(void) {
    uint8_t s[512];
    FILE *f = fopen("evidencia.img", "rb");
    if (!f || fread(s, 1, 512, f) != 512) {
        fprintf(stderr, "Ejecuta antes crear_evidencia\n");
        return 1;
    }
    fclose(f);
    if (s[510] != 0x55 || s[511] != 0xAA) {
        printf("No tiene la firma 55 AA\n");
        return 1;
    }
    for (int i = 0; i < 4; i++) {
        const uint8_t *p = s + 446 + 16 * i;
        if (p[4] == 0) continue;
        printf("Partición %d: tipo 0x%02x (%s)%s, inicio en el sector %u, %u sectores\n", i + 1, p[4], p[4] == 0x83 ? "Linux" : p[4] == 0x06 ? "FAT16" : "otro", p[0] == 0x80 ? ", arrancable" : "", leer32(p + 8), leer32(p + 12));
    }
    return 0;
}
