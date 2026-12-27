// Recorrido en profundidad (DFS) de un grafo con listas de adyacencia
// El esquema está dibujado en enunciados/grafo_dfs.png
// entrada: 4 3\n0 1\n0 2\n1 3\n
#include <iostream>
#include <list>
#include <vector>
using namespace std;

using grafo = vector<vector<int>>;

void dfs_rec(const grafo& G, int u, vector<bool>& vis, list<int>& L) {
    if (vis[u]) return;  // corta la recursión: ya visitado
    vis[u] = true;
    L.push_back(u);
    for (int v : G[u]) dfs_rec(G, v, vis, L);
}

list<int> dfs(const grafo& G) {
    list<int> L;
    vector<bool> vis(G.size(), false);
    for (size_t u = 0; u < G.size(); ++u) dfs_rec(G, (int)u, vis, L);  // por si hay partes sueltas
    return L;
}

int main() {
    int n, m;
    cout << "Número de vértices y de aristas, y después cada arista:\n";
    if (!(cin >> n >> m)) return 1;
    grafo G(n);
    for (int i = 0; i < m; i++) {
        int x, y;
        cin >> x >> y;
        if (x < 0 or y < 0 or x >= n or y >= n) return 1;
        G[x].push_back(y);
        G[y].push_back(x);
    }
    for (int i = 0; i < n; i++) {
        cout << "Vértices adyacentes a " << i << ":";
        for (int v : G[i]) cout << " " << v;
        cout << "\n";
    }
    for (int v : dfs(G)) cout << v << " ";
    cout << "\nProcesamiento finalizado\n";
}
