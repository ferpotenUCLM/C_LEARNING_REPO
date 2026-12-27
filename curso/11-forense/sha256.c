// SHA-256: la huella que demuestra que la evidencia no ha cambiado
// Compara con: sha256sum evidencia.img
#include <stdint.h>
#include <stdio.h>
#include <string.h>

static const uint32_t K[64] = {
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be,
    0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa,
    0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85,
    0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3,
    0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f,
    0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2};

typedef struct { uint32_t h[8]; uint8_t bloque[64]; size_t n; uint64_t total; } sha256;

static uint32_t rot(uint32_t x, int n) { return x >> n | x << (32 - n); }

static void procesar(sha256 *s) {
    uint32_t w[64], v[8];
    for (int i = 0; i < 16; i++) w[i] = (uint32_t)s->bloque[4 * i] << 24 | (uint32_t)s->bloque[4 * i + 1] << 16 | (uint32_t)s->bloque[4 * i + 2] << 8 | s->bloque[4 * i + 3];
    for (int i = 16; i < 64; i++) {
        uint32_t a = rot(w[i - 15], 7) ^ rot(w[i - 15], 18) ^ w[i - 15] >> 3;
        uint32_t b = rot(w[i - 2], 17) ^ rot(w[i - 2], 19) ^ w[i - 2] >> 10;
        w[i] = w[i - 16] + a + w[i - 7] + b;
    }
    memcpy(v, s->h, sizeof v);
    for (int i = 0; i < 64; i++) {
        uint32_t s1 = rot(v[4], 6) ^ rot(v[4], 11) ^ rot(v[4], 25), ch = (v[4] & v[5]) ^ (~v[4] & v[6]);
        uint32_t t1 = v[7] + s1 + ch + K[i] + w[i];
        uint32_t s0 = rot(v[0], 2) ^ rot(v[0], 13) ^ rot(v[0], 22), maj = (v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]);
        for (int j = 7; j > 0; j--) v[j] = v[j - 1];
        v[4] += t1;
        v[0] = t1 + s0 + maj;
    }
    for (int i = 0; i < 8; i++) s->h[i] += v[i];
    s->n = 0;
}

static void iniciar(sha256 *s) {
    const uint32_t h[8] = {0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19};
    memcpy(s->h, h, sizeof h);
    s->n = 0;
    s->total = 0;
}
static void anadir(sha256 *s, const uint8_t *p, size_t n) {
    s->total += n;
    while (n--) {
        s->bloque[s->n++] = *p++;
        if (s->n == 64) procesar(s);
    }
}
static void terminar(sha256 *s, char hex[65]) {
    uint64_t bits = s->total * 8;
    uint8_t uno = 0x80, cero = 0, lon[8];
    anadir(s, &uno, 1);
    while (s->n != 56) anadir(s, &cero, 1);
    for (int i = 0; i < 8; i++) lon[i] = (uint8_t)(bits >> (56 - 8 * i));
    anadir(s, lon, 8);
    for (int i = 0; i < 8; i++) sprintf(hex + 8 * i, "%08x", s->h[i]);
}

int main(int argc, char *argv[]) {
    char hex[65];
    sha256 s;
    iniciar(&s);
    anadir(&s, (const uint8_t *)"abc", 3);
    terminar(&s, hex);
    printf("abc: %s\n", hex);

    const char *ruta = argc > 1 ? argv[1] : "evidencia.img";
    FILE *f = fopen(ruta, "rb");
    if (!f) {
        perror(ruta);
        return 1;
    }
    uint8_t b[4096];
    size_t n;
    iniciar(&s);
    while ((n = fread(b, 1, sizeof b, f)) > 0) anadir(&s, b, n);
    fclose(f);
    terminar(&s, hex);
    printf("%s: %s\n", ruta, hex);
    return 0;
}
