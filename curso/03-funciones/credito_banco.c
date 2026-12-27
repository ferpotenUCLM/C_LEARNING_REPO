// Conceder un crédito según edad, ingresos y ahorro
// Corregido: la función prometía un int y no devolvía nada, y se le pasaba una variable sin inicializar.
// entrada: Marta\n35 21000 500\n
#include <stdbool.h>
#include <stdio.h>
#include <string.h>

bool conceder_prestamo(int edad, float ingresos, float ahorro) {
    if (edad >= 40) return ingresos >= 166000 || ahorro >= 657;
    return ahorro >= 433;
}

int main(void) {
    char nombre[50];
    int edad;
    float ingresos, ahorro;

    printf("Nombre:\n");
    if (fgets(nombre, sizeof nombre, stdin) == NULL) return 1;
    nombre[strcspn(nombre, "\n")] = '\0';
    printf("Edad, ingresos y ahorro:\n");
    if (scanf("%d %f %f", &edad, &ingresos, &ahorro) != 3) return 1;

    printf("%s, %d años, ingresos %.1f y ahorro %.1f\n", nombre, edad, ingresos, ahorro);
    printf("Préstamo %s\n", conceder_prestamo(edad, ingresos, ahorro) ? "concedido" : "no concedido");
    return 0;
}
