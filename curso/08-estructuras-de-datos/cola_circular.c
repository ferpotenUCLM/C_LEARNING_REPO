// Cola circular en un array: el final da la vuelta al principio
// Es la base del búfer de productores y consumidores.
#include <stdbool.h>
#include <stdio.h>
#define CAP 4

typedef struct { int dato[CAP]; int cabeza, n; } cola;

static bool meter(cola *c, int v) {
    if (c->n == CAP) return false;
    c->dato[(c->cabeza + c->n) % CAP] = v;
    c->n++;
    return true;
}

static bool sacar(cola *c, int *v) {
    if (c->n == 0) return false;
    *v = c->dato[c->cabeza];
    c->cabeza = (c->cabeza + 1) % CAP;
    c->n--;
    return true;
}

int main(void) {
    cola c = {0};
    int v;
    for (int i = 1; i <= 5; i++) printf("meter %d: %s\n", i, meter(&c, i) ? "ok" : "llena");
    sacar(&c, &v);
    printf("sale %d\n", v);
    meter(&c, 6);
    while (sacar(&c, &v)) printf("sale %d\n", v);
    return 0;
}
