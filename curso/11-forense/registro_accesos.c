// Detectar intentos de entrada por fuerza bruta en un registro
#include <stdio.h>
#include <string.h>
#define MAX_IP 20

static const char *registro =
    "23:01:10 FALLO root 203.0.113.7\n23:01:11 FALLO admin 203.0.113.7\n23:01:12 FALLO root 203.0.113.7\n"
    "23:02:40 OK fernando 192.0.2.15\n23:03:01 FALLO root 203.0.113.7\n23:03:02 OK root 203.0.113.7\n23:05:00 FALLO ana 192.0.2.22\n";

int main(void) {
    struct { char ip[16]; int fallos, entro; } t[MAX_IP];
    int n = 0;

    for (const char *p = registro; *p; p = strchr(p, '\n') + 1) {
        char hora[9], res[8], usuario[16], ip[16];
        if (sscanf(p, "%8s %7s %15s %15s", hora, res, usuario, ip) != 4) continue;
        int i = 0;
        while (i < n && strcmp(t[i].ip, ip)) i++;
        if (i == n) {
            if (n == MAX_IP) break;
            snprintf(t[n].ip, sizeof t[n].ip, "%s", ip);
            t[n].fallos = t[n].entro = 0;
            n++;
        }
        if (strcmp(res, "FALLO") == 0) t[i].fallos++;
        else if (t[i].fallos >= 3) t[i].entro = 1;  // entró después de muchos fallos
    }
    for (int i = 0; i < n; i++) printf("%-14s %d fallos%s\n", t[i].ip, t[i].fallos, t[i].entro ? "  <- entró tras varios fallos: investigar" : "");
    return 0;
}
