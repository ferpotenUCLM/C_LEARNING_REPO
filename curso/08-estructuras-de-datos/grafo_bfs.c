// Grafo con matriz de adyacencia: camino más corto con recorrido en anchura
#include <stdio.h>
#define N 7

int main(void) {
    int g[N][N] = {0};
    int arista[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 4}, {3, 5}, {4, 5}, {5, 6}};
    for (int i = 0; i < 7; i++) g[arista[i][0]][arista[i][1]] = g[arista[i][1]][arista[i][0]] = 1;

    int cola[N], ini = 0, fin = 0, padre[N], dist[N];
    for (int i = 0; i < N; i++) dist[i] = -1;
    cola[fin++] = 0;
    dist[0] = 0;
    padre[0] = -1;
    while (ini < fin) {
        int u = cola[ini++];
        for (int v = 0; v < N; v++)
            if (g[u][v] && dist[v] < 0) {
                dist[v] = dist[u] + 1;
                padre[v] = u;
                cola[fin++] = v;
            }
    }
    printf("Distancia de 0 a 6: %d. Camino al revés:", dist[6]);
    for (int v = 6; v != -1; v = padre[v]) printf(" %d", v);
    printf("\n");
    return 0;
}
