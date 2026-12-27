// El caso completo en C++: leer la imagen, buscar firmas y dar un informe
// Reúne RAII, vector, algoritmos y string. Necesita evidencia.img (11-forense/crear_evidencia.c).
#include <algorithm>
#include <array>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <iterator>
#include <string>
#include <vector>

struct Hallazgo { std::size_t pos, largo; std::string tipo; };

int main() {
    std::ifstream f("evidencia.img", std::ios::binary);  // se cierra solo
    if (!f) {
        std::cerr << "Ejecuta antes crear_evidencia\n";
        return 1;
    }
    const std::vector<std::uint8_t> d((std::istreambuf_iterator<char>(f)), {});

    const std::array<std::uint8_t, 3> cab{0xFF, 0xD8, 0xFF};
    const std::array<std::uint8_t, 2> fin{0xFF, 0xD9};
    std::vector<Hallazgo> h;
    for (auto it = d.begin(); (it = std::search(it, d.end(), cab.begin(), cab.end())) != d.end();) {
        auto e = std::search(it + 3, d.end(), fin.begin(), fin.end());
        if (e == d.end()) break;
        h.push_back({std::size_t(it - d.begin()), std::size_t(e - it) + 2, "JPEG"});
        it = e + 2;
    }
    std::ranges::sort(h, std::greater{}, &Hallazgo::largo);
    std::cout << "Imagen de " << d.size() << " bytes, " << h.size() << " hallazgos\n";
    for (const auto& [pos, largo, tipo] : h) std::cout << tipo << " en " << pos << ", " << largo << " bytes\n";
}
