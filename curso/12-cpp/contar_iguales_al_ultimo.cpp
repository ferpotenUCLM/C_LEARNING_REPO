// Cuántas veces aparece el último valor antes del final
// Corregido: el bucle paraba en i > 0 y se saltaba el primer elemento.
// entrada: 6\n4 1 4 2 4 4\n
#include <iostream>
#include <vector>
using namespace std;

int contar(const vector<int>& arr) {
    int cont = 0;
    for (size_t i = 0; i + 1 < arr.size(); i++) {
        if (arr[i] == arr.back()) cont++;
    }
    return cont;
}

int main() {
    int size;
    cout << "Tamaño del vector y sus valores:" << endl;
    if (!(cin >> size) or size <= 0) return 1;
    vector<int> arr(size);
    for (int& x : arr) cin >> x;
    cout << "ocurrencias: " << contar(arr) << endl;
    return 0;
}
