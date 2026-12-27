// División entera, resto y conversiones
// int entre int da int. Basta con que un operando sea double para obtener decimales.
#include <stdio.h>

int main(void) {
    int aprobados = 7, total = 9;

    printf("7 / 9          = %d\n", aprobados / total);
    printf("(double)7 / 9  = %.3f\n", (double)aprobados / total);
    printf("(double)(7/9)  = %.3f  <- la conversión llega tarde\n", (double)(aprobados / total));
    printf("-7 / 2 = %d y -7 %% 2 = %d  (trunca hacia cero)\n", -7 / 2, -7 % 2);

    int n = 3.99;  // se pierde la parte decimal
    unsigned char byte = (unsigned char)300;  // 300 - 256
    printf("int n = 3.99 guarda %d; (unsigned char)300 guarda %d\n", n, byte);
    printf("'A' + 1 = %d, que es la letra %c\n", 'A' + 1, 'A' + 1);
    return 0;
}
