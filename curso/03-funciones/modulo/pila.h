// Cabecera: lo que otros archivos pueden usar. Las guardas evitan incluirla dos veces.
#ifndef PILA_H
#define PILA_H

#include <stdbool.h>

typedef struct pila pila;  // tipo opaco: quien la usa no ve sus campos

pila *pila_crear(void);
bool pila_meter(pila *p, int valor);
bool pila_sacar(pila *p, int *valor);
int pila_tamano(const pila *p);
void pila_destruir(pila *p);

#endif
