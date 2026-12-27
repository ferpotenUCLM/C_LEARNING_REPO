// strcmp(a, b): compara carácter a carácter, distinguiendo mayúsculas
// Devuelve 0 si son iguales, negativo si a va antes y positivo si a va después.
// Corregido: fflush(stdin) no está definido, y scanf("%s") sin límite desborda el búfer.
// entrada: hola\nHola\n
#include <stdio.h>
#include <string.h>

int main(void) {
    char clave_secreta[] = "Hola";
    char intento[128];
    int intentos_restantes = 3;

    do {
        printf("Escribe la clave secreta:\n");
        if (scanf("%127s", intento) != 1) return 1;
        if (strcmp(clave_secreta, intento) == 0) {
            printf("Bienvenido al sistema\n");
            return 0;
        }
        intentos_restantes--;
        printf("Clave incorrecta, te quedan %d intentos\n", intentos_restantes);
    } while (intentos_restantes > 0);
    return 1;
}
