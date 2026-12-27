// Entrada y salida por teclado
// scanf necesita la dirección (&) de la variable. Para leer una línea entera, fgets.
// Corregido: gets se eliminó de C en 2011 porque no sabe cuánto cabe en el búfer.
// entrada: 21 7.85 P\nFernando P.\n
#include <stdio.h>
#include <string.h>

int main(void) {
    int edad;
    float media;
    char inicial;
    char nombre[25];

    printf("Edad, nota media e inicial del apellido:\n");
    if (scanf("%d %f %c", &edad, &media, &inicial) != 3) {
        printf("No he entendido los datos\n");
        return 1;
    }
    while (getchar() != '\n') {
        // descarta lo que quede de la línea anterior
    }

    printf("Nombre completo:\n");
    if (fgets(nombre, sizeof nombre, stdin) == NULL) return 1;
    nombre[strcspn(nombre, "\n")] = '\0';  // quita el salto de línea

    printf("Bienvenido, %s (%c). Tienes %d años y un %.2f de media.\n", nombre, inicial, edad, media);
    return 0;
}
