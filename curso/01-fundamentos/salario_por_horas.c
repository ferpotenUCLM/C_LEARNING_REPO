// Salario = horas trabajadas * sueldo por hora
// Corregido: horas y pago por hora se imprimían intercambiados.
// entrada: 40 12.5\n
#include <stdio.h>

int main(void) {
    float horas, por_hora;

    printf("Horas trabajadas y sueldo por hora:\n");
    if (scanf("%f %f", &horas, &por_hora) != 2) return 1;
    printf("HORAS: %.2f  PAGO POR HORA: %.2f  SALARIO FINAL: %.2f\n", horas, por_hora, horas * por_hora);
    return 0;
}
