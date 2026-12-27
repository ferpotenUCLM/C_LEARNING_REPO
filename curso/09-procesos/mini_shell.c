// Una terminal diminuta: lee, hace fork, exec y wait. Admite una tubería: ls | wc -l
// entrada: echo hola mundo\necho uno dos tres | wc -w\nsalir\n
#include <stdio.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>
#define MAX_ARG 16

static void trocear(char *s, char *arg[]) {
    int n = 0;
    for (char *t = strtok(s, " \t\n"); t && n < MAX_ARG - 1; t = strtok(NULL, " \t\n")) arg[n++] = t;
    arg[n] = NULL;
}

static void ejecutar(char *orden) {
    char *arg[MAX_ARG];
    trocear(orden, arg);
    if (!arg[0]) _exit(0);
    execvp(arg[0], arg);
    perror(arg[0]);
    _exit(127);
}

int main(void) {
    char linea[256];
    for (;;) {
        printf("mini> ");
        fflush(stdout);  // antes del fork, para no duplicar el búfer
        if (!fgets(linea, sizeof linea, stdin)) break;
        linea[strcspn(linea, "\n")] = '\0';
        if (strcmp(linea, "salir") == 0) break;

        char *der = strchr(linea, '|');
        if (!der) {
            if (fork() == 0) ejecutar(linea);
        } else {
            *der++ = '\0';
            int p[2];
            if (pipe(p) < 0) return 1;
            if (fork() == 0) {
                dup2(p[1], 1);
                close(p[0]);
                close(p[1]);
                ejecutar(linea);
            }
            if (fork() == 0) {
                dup2(p[0], 0);
                close(p[0]);
                close(p[1]);
                ejecutar(der);
            }
            close(p[0]);
            close(p[1]);
        }
        while (wait(NULL) > 0) {
        }
    }
    printf("adiós\n");
    return 0;
}
