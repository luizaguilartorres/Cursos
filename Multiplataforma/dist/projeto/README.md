# Sessões de estudo em Flutter e React Native

As duas versões têm a mesma interface de cadastro e a mesma regra de duração. Use seus próprios projetos gerados pelos templates e substitua o arquivo indicado.

## Flutter

Instale Flutter e confira seu ambiente com `flutter doctor`.
```sh
flutter create sessoes_flutter
cd sessoes_flutter
# Copie main.dart para lib/main.dart.
flutter run
```

## React Native

Instale Node.js LTS. Crie um projeto Expo com o template JavaScript.
```sh
npx create-expo-app@latest sessoes_react --template blank
cd sessoes_react
npx expo install react-native-safe-area-context
# Copie App.js para a raiz do projeto.
npx expo start
```
Use um aparelho com Expo Go compatível, uma build de desenvolvimento ou um emulador configurado. O simulador iOS exige macOS.

## Verificação comum

- Cadastre SQL por 20 minutos e Flutter por 35 minutos. O total deve ser 55.
- Tente 0, 601 e um campo de matéria vazio. A soma deve continuar igual.
- Abra o teclado, role a lista e verifique o foco e os controles.
- As versões iniciais guardam os registros na memória enquanto estão abertas.

Documentação de [Flutter](https://docs.flutter.dev/install) e [Expo](https://docs.expo.dev/more/create-expo/).
