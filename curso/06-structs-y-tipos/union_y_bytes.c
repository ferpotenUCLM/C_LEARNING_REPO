// union: varios campos sobre la misma memoria
// Sirve para mirar los bytes de un dato. En forense se usa a diario.
#include <stdint.h>
#include <stdio.h>

union vista {
    uint32_t entero;
    float real;
    uint8_t byte[4];
};

int main(void) {
    union vista v = {.entero = 0x11223344};
    printf("0x11223344 en memoria: %02x %02x %02x %02x -> %s\n", v.byte[0], v.byte[1], v.byte[2], v.byte[3], v.byte[0] == 0x44 ? "little endian" : "big endian");
    v.real = 1.0f;
    printf("1.0f por dentro: 0x%08x (signo %u, exponente %u)\n", v.entero, v.entero >> 31, v.entero >> 23 & 0xFF);
    return 0;
}
