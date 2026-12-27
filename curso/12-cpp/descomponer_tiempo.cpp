// Pasar segundos a horas, minutos y segundos
// Con int& la función devuelve tres resultados a la vez.
// entrada: 147\n100000\n
#include <iostream>
using namespace std;

void decompose(int n, int& h, int& m, int& s) {
    h = n / 3600;
    m = (n % 3600) / 60;
    s = n % 60;
}

int main() {
    int n, h, m, s;
    while (cin >> n) {
        decompose(n, h, m, s);
        cout << h << ":" << m << ":" << s << endl;
    }
    return 0;
}
