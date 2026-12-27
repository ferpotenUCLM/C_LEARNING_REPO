// struct: agrupar datos que van juntos
// Se copian enteros al asignar. Con un puntero se accede con ->.
#include <stdio.h>

typedef struct {
    char nombre[20];
    int edad;
    double nota;
} alumno;

static void subir(alumno *a, double puntos) {
    a->nota += puntos;
    if (a->nota > 10) a->nota = 10;
}

int main(void) {
    alumno a = {"Lucía", 20, 8.5};
    alumno b = a;  // copia independiente
    b.edad = 21;
    subir(&a, 2);
    printf("%s: %d años, %.1f\n", a.nombre, a.edad, a.nota);
    printf("%s: %d años, %.1f\n", b.nombre, b.edad, b.nota);

    alumno clase[] = {{"Ana", 19, 9.1}, {"Luis", 22, 6.4}, {.nombre = "Eva", .nota = 7.8}};
    double suma = 0;
    for (int i = 0; i < 3; i++) suma += clase[i].nota;
    printf("Media: %.2f. Edad de Eva sin indicar: %d\n", suma / 3, clase[2].edad);
    return 0;
}
