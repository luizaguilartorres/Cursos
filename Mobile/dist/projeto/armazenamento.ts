import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "mobile-lab-cartoes-v1";

export function recuperar() {
  return AsyncStorage.getItem(CHAVE);
}

export function armazenar(texto: string) {
  return AsyncStorage.setItem(CHAVE, texto);
}
