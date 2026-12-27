// Suma de los cuadrados de 1 a n
// entrada: 4\n
#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cout << "Introduce n:\n";
    cin >> n;
    for (int i = 1; i <= n; i++) sum += i * i;
    cout << sum << endl;
    return 0;
}
