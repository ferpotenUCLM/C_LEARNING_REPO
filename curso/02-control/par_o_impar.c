// Operador condicional: condición ? si_cierto : si_falso
// entrada: 7\n
#include <stdio.h>

int main(void) {
    int numero;

    puts("Escribe un número:");
    if (scanf("%d", &numero) != 1) return 1;
    printf("%s\n", numero % 2 == 0 ? "Es par" : "Es impar");
    return 0;
}
