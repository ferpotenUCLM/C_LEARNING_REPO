// while: contar de 0 a 100
#include <stdio.h>

int main(void) {
    int contador = 0;

    while (contador <= 100) {
        printf("%d%c", contador, contador % 10 == 0 ? '\n' : ' ');
        contador++;
    }
    return 0;
}
