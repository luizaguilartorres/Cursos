# Cartões de estudo

Projeto didático do Mobile Lab. O app permite revelar respostas, marcar revisões e criar novos cartões. Os dados ficam no aparelho, com AsyncStorage.

## Comece

Extraia todos os arquivos numa pasta. Instale Node.js LTS (22.18 ou superior) e rode:

```sh
npm install
npm start
```

Abra o projeto no Expo Go compatível com o SDK 58 ou siga a documentação do Expo para executar com uma build de desenvolvimento.

- Em Android, você pode usar um aparelho ou o emulador do Android Studio.
- Em iOS, você pode testar em um iPhone. O simulador do Xcode exige macOS.
- No Expo Go, computador e celular normalmente precisam estar na mesma rede para abrir o QR code.
- Para praticar pelo navegador, rode `npm run web`. Essa versão usa a adaptação web dos componentes nativos.

## Verifique

```sh
npm run typecheck
npm test
```

Abra o app, mostre a resposta de um cartão, marque-o como revisado e crie um novo cartão. Feche e reabra para conferir a persistência. Navegue com TalkBack, VoiceOver ou teclado conforme o ambiente.

`cartoes.ts` guarda as regras da coleção. `armazenamento.ts` conecta o estado ao armazenamento local. `App.tsx` monta as telas.
