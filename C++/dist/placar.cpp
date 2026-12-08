#include <algorithm>
#include <charconv>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>
#include <string_view>
#include <vector>

struct Jogador {
    std::string nome;
    int pontos;
};

Jogador ler_registro(std::string_view linha) {
    auto separador = linha.find(';');
    if (separador == std::string_view::npos || separador == 0 || separador > 63) {
        throw std::invalid_argument("Nome ou separador inválido.");
    }
    std::string_view texto = linha.substr(separador + 1);
    if (texto.empty() || texto.size() > 4 ||
        texto.find_first_not_of("0123456789") != std::string_view::npos) {
        throw std::invalid_argument("Trecho de pontos inválido.");
    }
    int pontos = 0;
    const char* fim = texto.data() + texto.size();
    auto [posicao, erro] = std::from_chars(texto.data(), fim, pontos);
    if (erro != std::errc{} || posicao != fim || pontos > 1000) {
        throw std::invalid_argument("Pontos fora do intervalo.");
    }
    return {std::string(linha.substr(0, separador)), pontos};
}

std::vector<Jogador> carregar(const char* caminho) {
    std::ifstream entrada(caminho);
    if (!entrada) {
        throw std::runtime_error("Não foi possível abrir o placar.");
    }

    std::vector<Jogador> jogadores;
    std::string linha;
    while (std::getline(entrada, linha)) {
        if (!linha.empty() && linha.back() == '\r') {
            linha.pop_back();
        }
        if (jogadores.size() == 100) {
            throw std::runtime_error("Limite de jogadores atingido.");
        }
        try {
            jogadores.push_back(ler_registro(linha));
        } catch (const std::invalid_argument&) {
            throw std::runtime_error(
                "Registro inválido na linha " + std::to_string(jogadores.size() + 1) + ".");
        }
    }
    if (entrada.bad() || !entrada.eof()) {
        throw std::runtime_error("Falha de leitura do placar.");
    }
    return jogadores;
}

int main(int argc, char* argv[]) {
    if (argc != 2) {
        std::cerr << "Uso: placar-cpp placar.txt\n";
        return 1;
    }
    try {
        auto jogadores = carregar(argv[1]);
        std::ranges::sort(jogadores, [](const Jogador& a, const Jogador& b) {
            if (a.pontos != b.pontos) {
                return a.pontos > b.pontos;
            }
            return a.nome < b.nome;
        });

        std::cout << "Classificação\n";
        for (std::size_t i = 0; i < jogadores.size(); ++i) {
            const auto& jogador = jogadores[i];
            std::cout << i + 1 << ". " << jogador.nome << " · " << jogador.pontos << " pontos\n";
        }
    } catch (const std::runtime_error& erro) {
        std::cerr << erro.what() << '\n';
        return 1;
    }
}
