// X-macros: una sola lista genera el enum y sus nombres
// Si añades un estado a la lista, todo lo demás se actualiza solo.
#include <stdio.h>

#define ESTADOS X(LISTO) X(EJECUTANDO) X(BLOQUEADO) X(TERMINADO)

enum estado {
#define X(n) n,
    ESTADOS
#undef X
    N_ESTADOS
};

static const char *nombres[] = {
#define X(n) #n,
    ESTADOS
#undef X
};

int main(void) {
    for (int e = LISTO; e < N_ESTADOS; e++) printf("%d -> %s\n", e, nombres[e]);
    return 0;
}
