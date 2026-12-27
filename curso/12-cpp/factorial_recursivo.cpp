// Factorial recursivo
// Corregido: con n = 0 el resultado no se guardaba en sum. Devolver el valor basta: sobra la referencia.
// entrada: 0 5 12\n
#include <iostream>
using namespace std;

int factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}

int main() {
    int n;
    while (cin >> n) cout << n << "! = " << factorial(n) << endl;
    return 0;
}
