# Cursos

Abra o `index.html` da raiz para acessar a Academia Dev e escolher um curso. Você também pode abrir o `dist/index.html` de cada curso diretamente.

O curso [Frameworks na prática](Frameworks/dist/index.html) reúne 32 aulas em 13 linguagens. Use o filtro de linguagem para escolher uma trilha e execute os exemplos no ambiente indicado em cada aula.

[Excel na prática](Excel/dist/index.html) e [Power Query no Excel](PowerQuery/dist/index.html) têm 12 aulas cada. Baixe a planilha de exercícios ou os CSVs na página do curso.

[Docker na prática](Docker/dist/index.html) tem 18 aulas e um diário de estudos com Nginx, Python e SQLite como projeto final. Baixe o projeto na página do curso para praticar com Docker Compose.

O `Dockerfile` e o `compose.yaml` do curso estão na [pasta do projeto](Docker/dist/projeto/README.md), junto com as instruções para rodar o diário.

## Publicar no PythonAnywhere

A Academia Dev é um site estático. Para publicar as aulas, exemplos e downloads, use a configuração de arquivos estáticos do PythonAnywhere. O pacote inclui a página inicial e os arquivos de publicação dos cursos.

1. Envie `academia-dev-pythonanywhere.zip` pela aba **Files** para sua pasta pessoal. Para gerar outro ZIP a partir dos arquivos já incluídos no seu commit, use `git archive --format=zip -o academia-dev-pythonanywhere.zip HEAD -- index.html ':(glob)*/dist/**'`.
2. Abra uma **Bash console** no PythonAnywhere e extraia o pacote.

   ```bash
   cd ~
   python3 -m zipfile -e academia-dev-pythonanywhere.zip academia-dev
   ```

3. Na aba **Web**, crie um aplicativo com **Add a new web app** e escolha **Manual configuration**. Pode usar uma versão de Python oferecida pelo painel.
4. Em **Static files**, adicione o mapeamento abaixo, trocando `SEU_USUARIO` pelo nome da sua conta.

   | URL | Directory |
   | --- | --- |
   | `/` | `/home/SEU_USUARIO/academia-dev` |

5. Clique em **Reload** e abra o domínio exibido na aba **Web**. Você também pode testar o endereço com `/index.html` no final para conferir se o arquivo está sendo servido.

Se aparecer a página padrão “Hello, World!”, confira na Bash console se os dois arquivos estão no diretório mapeado.

```bash
cd ~/academia-dev && pwd -P && ls -l index.html 'Academia Dev/dist/index.html'
```

Use o caminho exibido por `pwd -P` no campo **Directory** da entrada com **URL** `/`. Depois de clicar em **Reload**, teste `/index.html` no navegador. Se o comando mostrar um arquivo ausente, extraia o ZIP novamente na pasta indicada no passo 2.

Para atualizar o site, gere e envie o ZIP novamente, repita a extração e clique em **Reload**. Os projetos de exercícios são materiais para ler ou baixar. Execute-os no ambiente indicado em cada aula, como o Excel para computador para os exemplos de VBA.

[Hospedagem de sites estáticos](https://help.pythonanywhere.com/pages/HostingAStaticSite/) · [Upload de arquivos e ZIPs](https://help.pythonanywhere.com/pages/UploadingAndDownloadingFiles/)
