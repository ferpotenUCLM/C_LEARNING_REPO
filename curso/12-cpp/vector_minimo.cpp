// Mínimo de un vector
// const vector<int>& evita copiar el vector entero en cada llamada.
// entrada: 9\n3 7 4 2 1 5 8 10 9\n
#include <iostream>
#include <vector>
using namespace std;

void introducir_valores(vector<int>& arr) {
    for (size_t i = 0; i < arr.size(); i++) cin >> arr[i];
}

void imprimir_valores(const vector<int>& arr) {
    for (size_t i = 0; i < arr.size(); i++) cout << arr[i] << " ";
    cout << endl;
}

int get_min(const vector<int>& arr) {
    int v = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        if (arr[i] < v) v = arr[i];
    }
    return v;
}

int main() {
    int size;
    cout << "Tamaño del vector y sus valores:" << endl;
    if (!(cin >> size) or size <= 0) return 1;

    vector<int> arr(size);
    introducir_valores(arr);
    imprimir_valores(arr);
    cout << "min: " << get_min(arr) << endl;
    return 0;
}
