// Números aleatorios
// rand sigue una secuencia fija que depende de la semilla: la misma semilla da los mismos números.
// En un programa real se usa srand(time(NULL)) una sola vez, al empezar.
#include <stdio.h>
#include <stdlib.h>

// Entero uniforme en [min, max]. Descarta la cola para no favorecer a los números bajos.
static int entre(int min, int max) {
    int rango = max - min + 1;
    int limite = RAND_MAX - RAND_MAX % rango;
    int r;
    do r = rand(); while (r >= limite);
    return min + r % rango;
}

int main(void) {
    int veces[7] = {0};

    srand(42);
    printf("Diez tiradas de dado:");
    for (int i = 0; i < 10; i++) printf(" %d", entre(1, 6));
    printf("\n");

    for (int i = 0; i < 6000; i++) veces[entre(1, 6)]++;
    for (int c = 1; c <= 6; c++) printf("%d: %d veces\n", c, veces[c]);

    int carta[10];  // barajar: Fisher-Yates
    for (int i = 0; i < 10; i++) carta[i] = i + 1;
    for (int i = 9; i > 0; i--) {
        int j = entre(0, i), t = carta[i];
        carta[i] = carta[j];
        carta[j] = t;
    }
    printf("Baraja:");
    for (int i = 0; i < 10; i++) printf(" %d", carta[i]);
    printf("\n");
    return 0;
}
