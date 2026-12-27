// Campos de bits: varios datos en pocos bits
// El orden exacto depende del compilador. Para leer un formato de disco, usa máscaras.
#include <stdint.h>
#include <stdio.h>

struct fecha { uint16_t dia : 5, mes : 4, ano : 7; };  // año desde 1980

int main(void) {
    struct fecha f = {17, 10, 2024 - 1980};
    printf("%zu bytes: %d/%d/%d\n", sizeof f, f.dia, f.mes, f.ano + 1980);

    uint16_t fat = (uint16_t)((2024 - 1980) << 9 | 10 << 5 | 17);  // así la guarda FAT
    printf("Con máscaras: %d/%d/%d\n", fat & 31, fat >> 5 & 15, (fat >> 9) + 1980);
    return 0;
}
