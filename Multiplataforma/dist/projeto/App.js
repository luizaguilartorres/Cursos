import { useState } from "react";
import { Button, Keyboard, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export function minutosValidos(texto) {
  const limpo = texto.trim();
  if (!/^[0-9]+$/.test(limpo)) return null;
  const minutos = Number(limpo);
  return Number.isInteger(minutos) && minutos >= 1 && minutos <= 600 ? minutos : null;
}

function Tela() {
  const [materia, setMateria] = useState("");
  const [duracao, setDuracao] = useState("");
  const [sessoes, setSessoes] = useState([]);
  const [erro, setErro] = useState("");
  const total = sessoes.reduce((soma, sessao) => soma + sessao.minutos, 0);

  function adicionar() {
    const nome = materia.trim();
    const minutos = minutosValidos(duracao);
    if (!nome || nome.length > 80 || minutos === null) {
      setErro("Informe uma matéria de até 80 caracteres e de 1 a 600 minutos.");
      return;
    }
    setSessoes(atuais => [...atuais, { id: atuais.length + 1, materia: nome, minutos }]);
    setMateria("");
    setDuracao("");
    setErro("");
    Keyboard.dismiss();
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <Text accessibilityRole="header" style={estilos.titulo}>Sessões de estudo</Text>
        <Text>Total: {total} min</Text>
        <Text>Matéria</Text>
        <TextInput accessibilityLabel="Matéria" style={estilos.campo} value={materia} onChangeText={setMateria} />
        <Text>Minutos</Text>
        <TextInput accessibilityLabel="Minutos" style={estilos.campo} value={duracao}
          inputMode="numeric" onChangeText={setDuracao} />
        <Button title="Adicionar sessão" onPress={adicionar} />
        {!!erro && <Text accessibilityRole="alert">{erro}</Text>}
        {sessoes.map(item => <Text key={item.id}>{item.materia} · {item.minutos} min</Text>)}
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><Tela /></SafeAreaProvider>;
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#f2f8f4" },
  conteudo: { padding: 24, gap: 12 },
  titulo: { fontSize: 28, fontWeight: "700" },
  campo: { minHeight: 48, borderWidth: 1, borderColor: "#506b59", borderRadius: 8, padding: 10 },
});
