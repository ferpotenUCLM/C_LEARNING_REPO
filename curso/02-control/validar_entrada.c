// Pedir un número hasta que sea válido
// scanf devuelve cuántos datos ha leído. Si falla, el texto sigue en la entrada y hay que descartarlo.
// entrada: hola\n150\n42\n
#include <stdio.h>

int main(void) {
    int edad, leidos;

    do {
        printf("Edad (0 a 120): ");
        leidos = scanf("%d", &edad);
        int c;
        while ((c = getchar()) != '\n' && c != EOF) {
            // vacía el resto de la línea
        }
        if (leidos == EOF) return 1;
        if (leidos != 1) printf("Eso no es un número.\n");
        else if (edad < 0 || edad > 120) printf("Fuera de rango.\n");
    } while (leidos != 1 || edad < 0 || edad > 120);

    printf("Edad correcta: %d\n", edad);
    return 0;
}
