// Calculadora que recibe el nombre de la operación
// Corregido: «cambio» lleva un solo número y el programa leía dos, así que se desordenaba el resto.
// entrada: suma 4.3 5.7\nresta 0 1.5\nresta 1 1\ncambio 4.5\nsuma 6.5 3\nparar\n
#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << fixed << setprecision(2);
    string op;
    while (cin >> op and op != "parar") {
        double a, b;
        cin >> a;
        if (op == "cambio") {
            cout << -a << endl;
            continue;
        }
        cin >> b;
        if (op == "suma") cout << a + b << endl;
        else if (op == "resta") cout << a - b << endl;
    }
}
