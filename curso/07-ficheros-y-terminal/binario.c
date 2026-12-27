// Archivos binarios: fread, fwrite y fseek
// fseek permite ir directo al registro que interesa sin leer los anteriores.
#include <stdio.h>

typedef struct { int id; float saldo; } cuenta;

int main(void) {
    const char *ruta = "cuentas.bin";
    cuenta c[] = {{1, 100.5f}, {2, 20.0f}, {3, 999.9f}};

    FILE *f = fopen(ruta, "wb+");
    if (!f) return 1;
    fwrite(c, sizeof c[0], 3, f);
    printf("El archivo ocupa %ld bytes\n", ftell(f));

    cuenta x;
    fseek(f, 1 * (long)sizeof x, SEEK_SET);  // segundo registro
    if (fread(&x, sizeof x, 1, f) == 1) printf("Leído: id %d, saldo %.1f\n", x.id, x.saldo);

    x.saldo += 50;
    fseek(f, -(long)sizeof x, SEEK_CUR);  // vuelve atrás para sobrescribirlo
    fwrite(&x, sizeof x, 1, f);

    rewind(f);
    while (fread(&x, sizeof x, 1, f) == 1) printf("%d: %.1f\n", x.id, x.saldo);
    fclose(f);
    remove(ruta);
    return 0;
}
