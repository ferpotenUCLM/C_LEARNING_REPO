// Engrosar un número: cada cifra pasa a ser la mayor vista hasta ella
// Es el enunciado que quedaba sin resolver (enunciados/engrosar.png). Sin vectores y con recursión.
// entrada: 7 32064781 9000000\n
#include <algorithm>
#include <iostream>
using namespace std;

// Engrosa todo menos la última cifra; la última del resultado es el máximo visto hasta ahí.
int fatten(int x) {
    if (x < 10) return x;
    int resto = fatten(x / 10);
    return resto * 10 + max(resto % 10, x % 10);
}

int main() {
    int x;
    while (cin >> x) cout << x << " -> " << fatten(x) << endl;
}
