// Funciones: la que devuelve un valor y la que no
// Corregido: getedad se usaba también para el jugador B pero siempre preguntaba por el A.
// entrada: Ana 20\nLuis 23\n
#include <iostream>
#include <string>
using namespace std;

// Función: devuelve un valor. Procedimiento: función void, solo hace cosas.
void bienvenida() { cout << "Bienvenido al programa\n"; }

int get_edad(char jugador) {
    string nombre;
    int edad;
    cout << "Nombre y edad del jugador " << jugador << ":\n";
    cin >> nombre >> edad;
    cout << nombre << " tiene " << edad << " años\n";
    return edad;
}

int return_max_edad(int a, int b) {
    if (a > b) cout << "El jugador A es mayor que el B\n";
    else if (a < b) cout << "El jugador B es mayor que el A\n";
    else cout << "Tienen la misma edad\n";
    return max(a, b);
}

int main() {
    bienvenida();
    int a = get_edad('A');
    int b = get_edad('B');
    int m = return_max_edad(a, b);
    cout << "Edad máxima: " << m << "\n";
}
