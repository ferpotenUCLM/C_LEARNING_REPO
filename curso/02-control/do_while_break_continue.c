// do while, break y continue
// do while ejecuta el cuerpo al menos una vez. continue salta a la siguiente vuelta y break sale del bucle.
#include <stdio.h>

int main(void) {
    int i = 0;

    do {
        i++;
        if (i == 5) continue;  // se salta el 5
        if (i == 11) break;    // sale del bucle
        printf("%d ", i);
    } while (i <= 15);
    printf("\nEl bucle terminó con i = %d\n", i);
    return 0;
}
