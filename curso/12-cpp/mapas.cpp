// Contar palabras con map: la tabla hash de C en tres líneas
#include <iostream>
#include <map>
#include <sstream>
#include <string>

int main() {
    std::istringstream texto("el hilo a espera al hilo b y el hilo b espera al hilo a");
    std::map<std::string, int> veces;
    for (std::string p; texto >> p;) ++veces[p];
    for (const auto& [palabra, n] : veces) std::cout << palabra << ": " << n << "\n";
}
