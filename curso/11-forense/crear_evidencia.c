// Crea evidencia.img: un disco de prueba inventado para practicar
// Contiene una tabla de particiones, un directorio FAT con un archivo borrado y dos imágenes incrustadas.
// Los demás ejemplos de esta carpeta lo analizan. Nunca se trabaja sobre un disco real sin copiarlo antes.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define SECTOR 512
#define TOTAL (64 * SECTOR)

static void poner16(uint8_t *p, uint16_t v) { p[0] = v & 0xFF; p[1] = v >> 8; }
static void poner32(uint8_t *p, uint32_t v) { poner16(p, v & 0xFFFF); poner16(p + 2, v >> 16); }

static void entrada(uint8_t *d, const char *nombre83, uint16_t cluster, uint32_t tam, int dia, int hora) {
    memcpy(d, nombre83, 11);
    d[11] = 0x20;  // atributo: archivo
    poner16(d + 22, (uint16_t)(hora << 11 | 30 << 5));
    poner16(d + 24, (uint16_t)((2024 - 1980) << 9 | 10 << 5 | dia));
    poner16(d + 26, cluster);
    poner32(d + 28, tam);
}

int main(void) {
    static uint8_t d[TOTAL];
    srand(1234);

    // sector 0: tabla de particiones (MBR)
    uint8_t *p = d + 446;
    p[0] = 0x80;   // arrancable
    p[4] = 0x06;   // FAT16
    poner32(p + 8, 8);
    poner32(p + 12, 40);
    p[16 + 4] = 0x83;  // Linux
    poner32(p + 16 + 8, 48);
    poner32(p + 16 + 12, 16);
    d[510] = 0x55;
    d[511] = 0xAA;

    // sector 8: directorio. La primera letra 0xE5 marca un archivo borrado
    uint8_t *dir = d + 8 * SECTOR;
    const char *plan = "El intercambio es el jueves a las 22:30 en el muelle 7.\n";
    const char *lista = "pan\nleche\nhuevos\n";
    entrada(dir, "LISTA   TXT", 2, (uint32_t)strlen(lista), 14, 9);
    entrada(dir + 32, "PLAN    TXT", 3, (uint32_t)strlen(plan), 16, 23);
    dir[32] = 0xE5;
    entrada(dir + 64, "FOTO    DAT", 6, 700, 17, 8);
    memcpy(d + 10 * SECTOR, lista, strlen(lista));  // clúster 2 = sector 10
    memcpy(d + 11 * SECTOR, plan, strlen(plan));    // clúster 3: sigue ahí aunque esté borrado

    // sectores 14 en adelante: datos con dos «JPEG» diminutos dentro
    for (int i = 14 * SECTOR; i < 40 * SECTOR; i++) d[i] = (uint8_t)(rand() % 200);  // sin 0xFF
    const int inicio[] = {15 * SECTOR + 37, 22 * SECTOR + 201}, largo[] = {300, 650};
    for (int k = 0; k < 2; k++) {
        uint8_t *j = d + inicio[k];
        const uint8_t cab[] = {0xFF, 0xD8, 0xFF, 0xE0, 0, 16, 'J', 'F', 'I', 'F', 0};
        memcpy(j, cab, sizeof cab);
        j[largo[k] - 2] = 0xFF;
        j[largo[k] - 1] = 0xD9;
    }
    // sector 48: mensaje cifrado con XOR de un byte
    const char *oculto = "clave del armario: 4815162342";
    for (size_t i = 0; i < strlen(oculto); i++) d[48 * SECTOR + i] = (uint8_t)(oculto[i] ^ 0x5A);

    FILE *f = fopen("evidencia.img", "wb");
    if (!f) {
        perror("evidencia.img");
        return 1;
    }
    size_t n = fwrite(d, 1, TOTAL, f);
    fclose(f);
    printf("evidencia.img: %zu bytes, %zu sectores\n", n, n / SECTOR);
    return n == TOTAL ? 0 : 1;
}
