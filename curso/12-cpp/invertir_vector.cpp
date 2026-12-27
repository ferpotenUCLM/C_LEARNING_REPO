// Invertir un vector con dos índices que se cruzan
// Rescatado de la rama C++: no estaba en main. Ahora intercambia en el sitio, sin vector auxiliar.
// entrada: 5\n1 2 3 4 5\n
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void get_reverse(vector<int>& arr) {
    if (arr.empty()) return;
    for (size_t i = 0, j = arr.size() - 1; i < j; i++, j--) swap(arr[i], arr[j]);
}

int main() {
    int size;
    cout << "Tamaño del vector y sus valores:" << endl;
    if (!(cin >> size) or size < 0) return 1;
    vector<int> arr(size);
    for (int& x : arr) cin >> x;
    get_reverse(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}
