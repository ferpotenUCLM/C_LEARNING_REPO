// Descuento del 15 %
// entrada: 80\n
#include <stdio.h>

int main(void) {
    float precio;

    printf("Introduce el precio del producto:\n");
    if (scanf("%f", &precio) != 1) return 1;

    float precio_nuevo = 0.85f * precio;
    float descuento = precio - precio_nuevo;
    printf("Precio: %.2f, con el descuento queda en %.2f, total descontado: %.2f\n", precio, precio_nuevo, descuento);
    return 0;
}
