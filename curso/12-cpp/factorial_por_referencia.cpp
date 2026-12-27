// Factorial iterativo que modifica la variable recibida
// Hasta 12: 13! ya no cabe en un int.
// entrada: 0 1 4 12\n
#include <iostream>
using namespace std;

void factorial(int& n) {
    int prod = 1;
    if (n <= 12 and n >= 0) {
        for (int i = 1; i <= n; i++) prod *= i;
    }
    n = prod;
}

int main() {
    int n;
    while (cin >> n) {
        factorial(n);
        cout << n << endl;
    }
    return 0;
}
