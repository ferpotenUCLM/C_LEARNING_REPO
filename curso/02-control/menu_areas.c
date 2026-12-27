// Menú de áreas con switch
// Corregido: el área se guardaba en un int y perdía los decimales; faltaba la opción por defecto.
// entrada: 1\n2 5\n
#include <math.h>
#include <stdio.h>
#define PI 3.1416

int main(void) {
    int opcion;
    double a, b, h, area;

    printf("Menú de áreas\n");
    printf("1. Cilindro\n2. Cuadrado\n3. Triángulo\n4. Trapecio\n5. Rectángulo\n");
    printf("Introduce una opción:\n");
    if (scanf("%d", &opcion) != 1) return 1;

    switch (opcion) {
        case 1:
            printf("Radio y altura:\n");
            if (scanf("%lf %lf", &a, &h) != 2) return 1;
            area = 2 * PI * a * h + 2 * PI * pow(a, 2);
            break;
        case 2:
            printf("Lado:\n");
            if (scanf("%lf", &a) != 1) return 1;
            area = pow(a, 2);
            break;
        case 3:
            printf("Base y altura:\n");
            if (scanf("%lf %lf", &a, &h) != 2) return 1;
            area = a * h / 2;
            break;
        case 4:
            printf("Base mayor, base menor y altura:\n");
            if (scanf("%lf %lf %lf", &a, &b, &h) != 3) return 1;
            area = (a + b) * h / 2;
            break;
        case 5:
            printf("Lado y altura:\n");
            if (scanf("%lf %lf", &a, &h) != 2) return 1;
            area = a * h;
            break;
        default:
            printf("Esa opción no existe\n");
            return 1;
    }
    printf("Área: %.2f\n", area);
    return 0;
}
