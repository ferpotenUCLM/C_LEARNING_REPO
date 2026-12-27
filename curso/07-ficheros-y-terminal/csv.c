// Leer un CSV con fgets y sscanf
// Leer por líneas evita que un dato mal escrito desordene los siguientes.
#include <stdio.h>

int main(void) {
    const char *ruta = "ventas.csv";
    FILE *f = fopen(ruta, "w+");
    if (!f) return 1;
    fputs("producto,unidades,precio\nraton,3,12.50\nteclado,mal,30\nmonitor,2,149.99\n", f);
    rewind(f);

    char linea[100], producto[30];
    int unidades, n = 0;
    double precio, total = 0;
    while (fgets(linea, sizeof linea, f)) {
        n++;
        if (n == 1) continue;  // cabecera
        if (sscanf(linea, "%29[^,],%d,%lf", producto, &unidades, &precio) != 3) {
            printf("Línea %d no válida: %s", n, linea);
            continue;
        }
        printf("%-10s %2d x %7.2f\n", producto, unidades, precio);
        total += unidades * precio;
    }
    printf("Total: %.2f\n", total);
    fclose(f);
    remove(ruta);
    return 0;
}
