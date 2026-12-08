import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { armazenar, recuperar } from "./armazenamento";
import { adicionar, lerColecao, marcar } from "./cartoes";
import type { Colecao } from "./cartoes";

function Botao({ children, onPress, secundario = false }: {
  children: ReactNode;
  onPress: () => void;
  secundario?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [styles.botao, secundario && styles.secundario, pressed && styles.pressionado]}>
      <Text style={[styles.textoBotao, secundario && styles.textoSecundario]}>{children}</Text>
    </Pressable>
  );
}

function Tela() {
  const [colecao, setColecao] = useState<Colecao | null>(null);
  const [erroLeitura, setErroLeitura] = useState(false);
  const [tela, setTela] = useState<"revisar" | "criar">("revisar");
  const [indice, setIndice] = useState(0);
  const [aberto, setAberto] = useState(false);
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState("");
  const [aviso, setAviso] = useState("");
  const [erroGravacao, setErroGravacao] = useState(false);
  const fila = useRef(Promise.resolve());

  useEffect(() => {
    let ativa = true;
    recuperar().then(texto => {
      const valor = lerColecao(texto);
      if (ativa) setColecao(valor);
    }).catch(() => {
      if (ativa) setErroLeitura(true);
    });
    return () => { ativa = false; };
  }, []);

  useEffect(() => {
    if (!colecao) return;
    const dados = JSON.stringify(colecao);
    fila.current = fila.current.then(async () => {
      try {
        await armazenar(dados);
        setErroGravacao(false);
      } catch {
        setErroGravacao(true);
      }
    });
  }, [colecao]);

  if (!colecao) {
    return <SafeAreaView style={styles.safe}>
      <Text style={styles.sistema}>{erroLeitura
        ? "Não foi possível ler os cartões. Feche e abra o aplicativo para tentar novamente."
        : "Carregando cartões…"}</Text>
    </SafeAreaView>;
  }
  const atual = colecao.cartoes[indice];
  const revisado = colecao.revisados.includes(atual.id);

  function guardar() {
    if (!colecao) return;
    try {
      const nova = adicionar(colecao, pergunta, resposta);
      setColecao(nova);
      setIndice(nova.cartoes.length - 1);
      setPergunta("");
      setResposta("");
      setAberto(false);
      setTela("revisar");
      setAviso("Cartão criado.");
    } catch (erro) {
      setAviso(erro instanceof Error ? erro.message : "Não foi possível criar o cartão.");
    }
  }

  function avancar() {
    if (!colecao) return;
    setIndice((indice + 1) % colecao.cartoes.length);
    setAberto(false);
    setAviso("");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.conteudo}>
        <Text style={styles.etiqueta}>{Platform.OS === "web" ? "Versão web de treino" : "Revisão no celular"}</Text>
        <Text style={styles.h1} accessibilityRole="header">Cartões de estudo</Text>
        <Text style={styles.texto}>{colecao.revisados.length} de {colecao.cartoes.length} revisados</Text>
        <View style={styles.linha}>
          <Botao secundario={tela !== "revisar"} onPress={() => { setTela("revisar"); setAviso(""); }}>Revisar</Botao>
          <Botao secundario={tela !== "criar"} onPress={() => { setTela("criar"); setAviso(""); }}>Criar cartão</Botao>
        </View>
        {tela === "revisar" ? (
          <View style={styles.cartao}>
            <Text style={styles.etiqueta}>Cartão {indice + 1} de {colecao.cartoes.length}</Text>
            <Text style={styles.h2} accessibilityRole="header">{atual.pergunta}</Text>
            {aberto && <Text style={styles.texto}>{atual.resposta}</Text>}
            <View style={styles.linha}>
              <Botao onPress={() => setAberto(!aberto)}>{aberto ? "Ocultar resposta" : "Ver resposta"}</Botao>
              <Botao secundario onPress={avancar}>Próximo</Botao>
              {aberto && !revisado && <Botao secundario onPress={() => {
                setColecao(marcar(colecao, atual.id));
                setAviso("Cartão revisado.");
              }}>Marcar revisado</Botao>}
            </View>
            {revisado && <Text style={styles.etiqueta}>Cartão revisado</Text>}
          </View>
        ) : (
          <View style={styles.cartao}>
            <Text style={styles.h2} accessibilityRole="header">Novo cartão</Text>
            <Text style={styles.texto}>Pergunta</Text>
            <TextInput style={styles.campo} accessibilityLabel="Pergunta" value={pergunta}
              maxLength={120} onChangeText={setPergunta} />
            <Text style={styles.texto}>Resposta</Text>
            <TextInput style={[styles.campo, styles.multilinha]} accessibilityLabel="Resposta" value={resposta}
              maxLength={240} multiline onChangeText={setResposta} />
            <Botao onPress={guardar}>Salvar cartão</Botao>
          </View>
        )}
        {!!aviso && <Text style={styles.texto} accessibilityLiveRegion="polite">{aviso}</Text>}
        {erroGravacao && <Text style={styles.texto} accessibilityRole="alert">Não foi possível guardar as mudanças no aparelho.</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><Tela /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#101e29" },
  conteudo: { gap: 14, width: "100%", maxWidth: 650, alignSelf: "center", padding: 22, paddingBottom: 44 },
  sistema: { color: "#e6f4f8", padding: 22, fontSize: 16 },
  etiqueta: { color: "#a0e7e3", fontSize: 14, fontWeight: "700" },
  h1: { color: "#f4faff", fontSize: 36, fontWeight: "800" },
  h2: { color: "#f4faff", fontSize: 25, fontWeight: "700" },
  texto: { color: "#d7e9f4", fontSize: 16, lineHeight: 24 },
  linha: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  cartao: { gap: 13, backgroundColor: "#1d3342", borderColor: "#456456", borderWidth: 1, borderRadius: 18, padding: 18 },
  botao: { minHeight: 48, justifyContent: "center", paddingVertical: 10, paddingHorizontal: 13, borderRadius: 10, backgroundColor: "#c9f292" },
  secundario: { backgroundColor: "#294759" },
  pressionado: { opacity: 0.75 },
  textoBotao: { color: "#1b3325", fontSize: 16, fontWeight: "700" },
  textoSecundario: { color: "#f4faff" },
  campo: { minHeight: 48, color: "#f4faff", backgroundColor: "#122432", borderWidth: 1, borderColor: "#668497", borderRadius: 8, padding: 10, fontSize: 16 },
  multilinha: { minHeight: 98, textAlignVertical: "top" },
});
