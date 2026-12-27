// std::vector: el array dinámico que se libera solo
// entrada: 7 9 5 8 6\n
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> calificaciones(5);
    for (int& c : calificaciones) cin >> c;  // con & se modifica cada elemento
    calificaciones.push_back(10);            // crece cuando hace falta
    for (int c : calificaciones) cout << c << " ";
    cout << "\nTamaño: " << calificaciones.size() << endl;
    return 0;
}
