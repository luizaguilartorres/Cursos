import Foundation
import SwiftUI

private struct Sessao: Identifiable {
    let id = UUID()
    let materia: String
    let minutos: Int
}

func minutosValidos(_ texto: String) -> Int? {
    let numero = texto.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !numero.isEmpty,
          numero.utf8.allSatisfy({ (48...57).contains($0) }),
          let minutos = Int(numero), (1...600).contains(minutos) else { return nil }
    return minutos
}

struct ContentView: View {
    @State private var materia = ""
    @State private var duracao = ""
    @State private var erro = ""
    @State private var sessoes: [Sessao] = []
    @FocusState private var foco: Campo?
    private enum Campo: Hashable { case materia, duracao }

    var body: some View {
        NavigationStack {
            List {
                Section("Adicionar sessão") {
                    TextField("Matéria", text: $materia).focused($foco, equals: .materia)
                    TextField("Minutos", text: $duracao)
                        .keyboardType(.numberPad)
                        .focused($foco, equals: .duracao)
                    Button("Adicionar sessão", action: adicionar)
                    if !erro.isEmpty {
                        Text(erro).foregroundStyle(.red)
                    }
                }
                Section("Total: \(sessoes.reduce(0) { $0 + $1.minutos }) min") {
                    if sessoes.isEmpty {
                        Text("Nenhuma sessão registrada.")
                    }
                    ForEach(sessoes) { sessao in
                        VStack(alignment: .leading) {
                            Text(sessao.materia)
                            Text("\(sessao.minutos) min").foregroundStyle(.secondary)
                        }
                    }
                }
            }
            .navigationTitle("Sessões de estudo")
        }
    }

    private func adicionar() {
        let nome = materia.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !nome.isEmpty, nome.count <= 80, let minutos = minutosValidos(duracao) else {
            erro = "Informe uma matéria de até 80 caracteres e de 1 a 600 minutos."
            return
        }
        sessoes.append(Sessao(materia: nome, minutos: minutos))
        materia = ""
        duracao = ""
        erro = ""
        foco = nil
    }
}
