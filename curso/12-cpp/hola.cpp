// De C a C++: el mismo hola, con flujos y string
// entrada: Fernando\n
#include <iostream>
#include <string>

int main() {
    std::string nombre;  // crece sola: sin tamaño máximo ni \0 que vigilar
    std::cout << "¿Cómo te llamas?\n";
    std::getline(std::cin, nombre);
    std::cout << "Hola, " << nombre << ". Tu nombre tiene " << nombre.size() << " letras\n";
    return 0;
}
