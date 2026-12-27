// ++a y a++
// ++a suma y entrega el valor nuevo. a++ entrega el valor antiguo y después suma.
#include <stdio.h>

int main(void) {
    int a = 0;
    int b;

    b = ++a;
    printf("Preincremento:  a = %d, b = %d\n", a, b);

    a = 0;
    b = a++;
    printf("Postincremento: a = %d, b = %d\n", a, b);
    return 0;
}
