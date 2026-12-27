// optional: puede no haber valor. variant: una union que sabe qué guarda
#include <charconv>
#include <iostream>
#include <optional>
#include <string>
#include <string_view>
#include <variant>

std::optional<int> a_entero(std::string_view s) {
    int v;
    auto [fin, err] = std::from_chars(s.data(), s.data() + s.size(), v);
    if (err != std::errc{} || fin != s.data() + s.size()) return std::nullopt;
    return v;
}

int main() {
    for (std::string_view s : {"42", "4x", ""}) std::cout << "«" << s << "» -> " << a_entero(s).value_or(-1) << "\n";

    std::variant<int, std::string> x = 7;
    std::cout << "índice " << x.index() << ": " << std::get<int>(x) << "\n";
    x = std::string("texto");
    std::visit([](const auto& v) { std::cout << "ahora guarda: " << v << "\n"; }, x);
}
