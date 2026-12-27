// enum y máquina de estados: un semáforo
#include <stdio.h>

typedef enum { ROJO, VERDE, AMBAR } luz;

static luz siguiente(luz l) {
    switch (l) {
        case ROJO: return VERDE;
        case VERDE: return AMBAR;
        case AMBAR: return ROJO;
    }
    return ROJO;
}

int main(void) {
    const char *nombre[] = {"rojo", "verde", "ámbar"};
    const int segundos[] = {30, 25, 4};
    luz l = ROJO;
    for (int i = 0; i < 6; i++) {
        printf("%s %d s\n", nombre[l], segundos[l]);
        l = siguiente(l);
    }
    return 0;
}
