// Agenda: array de structs, búsqueda y ordenación con qsort
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char nombre[16]; int telefono; } contacto;

static int por_nombre(const void *a, const void *b) {
    return strcmp(((const contacto *)a)->nombre, ((const contacto *)b)->nombre);
}

int main(void) {
    contacto ag[] = {{"Zoe", 600111}, {"Bruno", 600222}, {"Marta", 600333}, {"Alba", 600444}};
    size_t n = sizeof ag / sizeof ag[0];

    qsort(ag, n, sizeof ag[0], por_nombre);
    for (size_t i = 0; i < n; i++) printf("%-8s %d\n", ag[i].nombre, ag[i].telefono);

    contacto clave = {"Marta", 0};
    contacto *r = bsearch(&clave, ag, n, sizeof ag[0], por_nombre);
    if (r) printf("Marta está en la posición %ld\n", (long)(r - ag));
    return 0;
}
