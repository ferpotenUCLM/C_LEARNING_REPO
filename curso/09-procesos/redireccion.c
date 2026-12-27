// Redirigir la salida con dup2: así funciona el > de la terminal
#include <fcntl.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    const char *ruta = "salida_redirigida.txt";
    if (fork() == 0) {
        int fd = open(ruta, O_WRONLY | O_CREAT | O_TRUNC, 0644);
        if (fd < 0) return 1;
        dup2(fd, STDOUT_FILENO);  // el descriptor 1 pasa a ser el archivo
        close(fd);
        printf("Esto no sale en pantalla\n");
        return 0;
    }
    wait(NULL);
    char linea[60];
    FILE *f = fopen(ruta, "r");
    if (!f) return 1;
    if (fgets(linea, sizeof linea, f)) printf("El archivo contiene: %s", linea);
    fclose(f);
    remove(ruta);
    return 0;
}
