// Memoria dinámica: pedir, comprobar, usar y liberar
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *v = malloc(n * sizeof *v);  // el contenido inicial es basura
    if (v == NULL) {
        fprintf(stderr, "No hay memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) v[i] = (i + 1) * 11;

    int *mas = realloc(v, 8 * sizeof *v);  // puede mover el bloque
    if (mas == NULL) {
        free(v);
        return 1;
    }
    v = mas;
    for (int i = n; i < 8; i++) v[i] = 0;
    for (int i = 0; i < 8; i++) printf("%d ", v[i]);
    printf("\n");

    free(v);
    v = NULL;  // así un uso posterior falla enseguida y no en silencio
    return 0;
}
