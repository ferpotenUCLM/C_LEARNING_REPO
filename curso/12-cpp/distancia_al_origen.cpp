// Distancia de un punto al origen
// Corregido: el enunciado pide una función que devuelva el resultado; antes lo guardaba en b. El bucle no terminaba nunca.
// entrada: 634 371\n-31 -21\n-23 23\n
#include <cmath>
#include <iostream>
using namespace std;

double dist_or(double x, double y) { return sqrt(x * x + y * y); }

int main() {
    double a, b;
    while (cin >> a >> b) cout << dist_or(a, b) << endl;
    return 0;
}
