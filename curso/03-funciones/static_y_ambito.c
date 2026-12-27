// Ámbito, duración y static
// Una variable static local conserva su valor entre llamadas. Una función static solo se ve en su archivo.
#include <stdio.h>

static int siguiente_id(void) {
    static int ultimo = 100;  // se inicializa una sola vez
    return ++ultimo;
}

int main(void) {
    int x = 1;
    {
        int x = 2;  // tapa a la x de fuera
        printf("x dentro del bloque: %d\n", x);
    }
    printf("x fuera del bloque: %d\n", x);
    for (int i = 0; i < 3; i++) printf("id = %d\n", siguiente_id());
    return 0;
}
