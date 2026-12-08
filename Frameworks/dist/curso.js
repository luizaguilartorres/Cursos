const courseLanguages = {
  javascript: "JavaScript", typescript: "TypeScript", python: "Python", java: "Java",
  csharp: "C#", go: "Go", c: "C", cpp: "C++", kotlin: "Kotlin", swift: "Swift",
  dart: "Dart", sql: "SQL", vba: "VBA"
};

const course = [
  ["React", "javascript", "Componentes, listas e estado em uma interface web.", "https://react.dev/learn", [
    ["Componentes e listas", "React é uma biblioteca de interfaces. Componentes retornam JSX, e a chave de cada item permite que React o identifique entre renderizações.", [
      "Com Node.js compatível com o Vite, execute npm create vite@latest estudos-react -- --template react.",
      "Entre em estudos-react, execute npm install e substitua src/App.jsx pelo exemplo.",
      "Execute npm run dev e abra o endereço mostrado no terminal."
    ], "App.jsx", `const sessoes = [
  { id: 1, materia: "React", minutos: 25 },
  { id: 2, materia: "Git", minutos: 35 }
];

export default function App() {
  return <main>
    <h1>Sessões de estudo</h1>
    <ul>{sessoes.map(s => <li key={s.id}>{s.materia}: {s.minutos} min</li>)}</ul>
  </main>;
}`, "Mostre uma terceira sessão.", "Acrescente um objeto com id único ao array.", "Uma lista com React: 25 min e Git: 35 min."],
    ["Estado e eventos", "useState armazena o total entre renderizações. A função de atualização recebe o estado anterior e devolve o próximo valor.", [
      "Substitua src/App.jsx no projeto da primeira aula.",
      "Execute npm run dev se o servidor estiver parado.",
      "Clique duas vezes e observe a alteração sem recarregar a página."
    ], "App.jsx", `import { useState } from "react";

export default function App() {
  const [minutos, setMinutos] = useState(60);
  return <main>
    <p>Total: {minutos} min</p>
    <button onClick={() => setMinutos(total => total + 15)}>Adicionar 15 min</button>
  </main>;
}`, "Adicione um botão que zera a contagem.", "Use setMinutos(0) no evento do segundo botão.", "A tela começa em 60 min e chega a 90 min após dois cliques."]
  ]],
  ["Express", "javascript", "Rotas HTTP e respostas JSON com Node.js.", "https://expressjs.com/en/starter/basic-routing.html", [
    ["Primeira rota JSON", "Express associa um método HTTP e um caminho a uma função. res.json serializa a resposta como JSON.", [
      "Em uma pasta separada, execute npm init -y e npm install express.",
      "Salve o código como server.cjs e execute node server.cjs.",
      "Abra http://127.0.0.1:3000/sessoes."
    ], "server.cjs", `const express = require("express");
const app = express();
const sessoes = [{ materia: "Express", minutos: 25 }, { materia: "Git", minutos: 35 }];

app.get("/sessoes", (_req, res) => res.json(sessoes));
app.listen(3000, "127.0.0.1");`, "Crie uma rota /saude.", "Use app.get com um objeto { ok: true }.", "A rota /sessoes retorna um array JSON com dois itens."],
    ["Parâmetros de consulta", "req.query fornece os parâmetros após o ponto de interrogação. Valide o tipo antes de usar a entrada em operações de texto.", [
      "Substitua server.cjs e reinicie o processo com node server.cjs.",
      "Abra http://127.0.0.1:3000/sessoes?materia=Git.",
      "Compare com /sessoes sem parâmetro e com /sessoes?materia=SQL."
    ], "server.cjs", `const express = require("express");
const app = express();
const sessoes = [{ materia: "Express", minutos: 25 }, { materia: "Git", minutos: 35 }];

app.get("/sessoes", (req, res) => {
  const { materia } = req.query;
  if (materia === undefined) return res.json(sessoes);
  if (typeof materia !== "string") return res.status(400).json({ erro: "Matéria inválida" });
  res.json(sessoes.filter(s => s.materia.toLowerCase() === materia.toLowerCase()));
});
app.listen(3000, "127.0.0.1");`, "Faça o filtro ignorar espaços nas pontas.", "Use materia.trim() antes de toLowerCase().", "Git retorna uma sessão de 35 minutos e SQL retorna []."]
  ]],
  ["Angular", "typescript", "Componentes standalone e estado reativo com signals.", "https://angular.dev/essentials", [
    ["Componente standalone", "Angular usa um componente raiz, que pode ser iniciado por bootstrapApplication. A interpolação coloca valores do componente no template.", [
      "Com Node.js compatível, execute npx --yes --package @angular/cli ng new estudos-angular --routing=false --style=css --ssr=false e siga as perguntas do instalador.",
      "Entre no projeto e substitua src/main.ts. Confira se src/index.html contém <app-root></app-root>.",
      "Execute npm start e abra http://localhost:4200."
    ], "main.ts", `import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";

@Component({
  selector: "app-root",
  standalone: true,
  template: "<h1>{{ titulo }}</h1><p>Total: {{ minutos }} min</p>"
})
class App {
  titulo = "Painel de estudos";
  minutos = 25 + 35;
}

bootstrapApplication(App);`, "Exiba a quantidade de sessões no template.", "Declare uma propriedade e use {{ quantidade }}.", "A página mostra Painel de estudos e Total: 60 min."],
    ["Signals e eventos de clique", "Um signal guarda estado reativo. A leitura chama a função do signal. update calcula o próximo valor a partir do atual.", [
      "Substitua src/main.ts no mesmo projeto.",
      "Abra a página com npm start.",
      "Clique no botão e compare a linha do template com a atualização no componente."
    ], "main.ts", `import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";

@Component({
  selector: "app-root",
  standalone: true,
  template: "<p>Total: {{ minutos() }} min</p><button (click)='adicionar()'>Adicionar 15 min</button>"
})
class App {
  readonly minutos = signal(60);
  adicionar() { this.minutos.update(total => total + 15); }
}

bootstrapApplication(App);`, "Inclua um evento para zerar o total.", "Adicione um método que chama this.minutos.set(0).", "O primeiro clique altera o total de 60 para 75 min."]
  ]],
  ["NestJS", "typescript", "Controllers, decorators e parâmetros de rota.", "https://docs.nestjs.com/controllers", [
    ["Controller HTTP", "Controller define um prefixo e Get liga um método a uma rota. O Nest converte objetos retornados em JSON.", [
      "Execute npx --yes --package @nestjs/cli nest new estudos-nest --package-manager npm --skip-git.",
      "Entre no projeto e substitua src/app.controller.ts pelo exemplo, mantendo o nome AppController.",
      "Execute npm run start:dev e abra http://localhost:3000/sessoes. Pare outros exemplos que usem a porta 3000."
    ], "app.controller.ts", `import { Controller, Get } from "@nestjs/common";

@Controller("sessoes")
export class AppController {
  @Get()
  listar() {
    return [{ id: 1, materia: "NestJS", minutos: 25 }];
  }
}`, "Inclua uma rota /sessoes/resumo.", "Crie outro método com @Get('resumo').", "GET /sessoes retorna a sessão NestJS."],
    ["Conversão de parâmetros e 404", "ParseIntPipe valida e converte o parâmetro. NotFoundException representa um recurso ausente.", [
      "Substitua src/app.controller.ts no mesmo projeto.",
      "Com npm run start:dev, abra /sessoes/1 no endereço local.",
      "Compare as respostas de /sessoes/2 e /sessoes/abc."
    ], "app.controller.ts", `import { Controller, Get, NotFoundException, Param, ParseIntPipe } from "@nestjs/common";

@Controller("sessoes")
export class AppController {
  @Get(":id")
  buscar(@Param("id", ParseIntPipe) id: number) {
    if (id !== 1) throw new NotFoundException("Sessão inexistente");
    return { id, materia: "NestJS", minutos: 25 };
  }
}`, "Aceite também o id 2 com conteúdo diferente.", "Armazene duas sessões em um array e procure com find().", "O id 1 retorna 200, o id 2 retorna 404 e abc retorna 400."]
  ]],
  ["Django", "python", "URLs, views e respostas com um projeto Django.", "https://docs.djangoproject.com/en/5.2/intro/tutorial01/", [
    ["URL e view", "O projeto usa urlpatterns para escolher a função que responde a uma URL. JsonResponse transforma um dicionário em JSON.", [
      "Em um ambiente virtual ativo, execute python -m pip install 'Django>=5.2,<5.3'.",
      "Na pasta de prática, execute python -m django startproject estudos . e substitua estudos/urls.py.",
      "Execute python manage.py runserver e abra http://127.0.0.1:8000/sessoes/."
    ], "urls.py", `from django.http import JsonResponse
from django.urls import path


def sessoes(request):
    return JsonResponse({"sessoes": [{"materia": "Django", "minutos": 25}]})


urlpatterns = [path("sessoes/", sessoes)]`, "Inclua uma segunda sessão no JSON.", "Acrescente outro dicionário à lista.", "GET /sessoes/ retorna um objeto com a lista sessoes."],
    ["Conversores de rota e respostas 404", "O conversor int entrega um número à view. Http404 sinaliza que um caminho válido aponta para um item inexistente.", [
      "Substitua estudos/urls.py no projeto anterior.",
      "Execute python manage.py runserver.",
      "Compare /sessoes/1/ e /sessoes/2/."
    ], "urls.py", `from django.http import Http404, JsonResponse
from django.urls import path


def sessao(request, identificador):
    if identificador != 1:
        raise Http404("Sessão inexistente")
    return JsonResponse({"id": identificador, "materia": "Django", "minutos": 25})


urlpatterns = [path("sessoes/<int:identificador>/", sessao)]`, "Inclua uma view /resumo/ que some duas durações.", "Retorne JsonResponse com a chave total e registre mais um path.", "O id 1 retorna JSON e o id 2 retorna 404."]
  ]],
  ["FastAPI", "python", "Endpoints tipados, documentação interativa e validação.", "https://fastapi.tiangolo.com/tutorial/", [
    ["Primeira API e documentação", "O decorator get liga a função a uma rota. FastAPI gera documentação interativa a partir das rotas e dos tipos usados.", [
      "Em um ambiente virtual ativo, execute python -m pip install 'fastapi[standard]'.",
      "Salve main.py e execute python -m uvicorn main:app --port 8001.",
      "Abra http://127.0.0.1:8001/docs e teste GET /resumo."
    ], "main.py", `from fastapi import FastAPI

app = FastAPI()


@app.get("/resumo")
def resumo() -> dict[str, int]:
    return {"total": sum([25, 35])}`, "Acrescente o número de sessões à resposta.", "O tipo dict[str, int] admite outras chaves com valores inteiros.", "GET /resumo retorna {“total”: 60}."],
    ["Corpo de requisição com Pydantic", "BaseModel declara o contrato recebido. Field aplica limites numéricos antes de chamar a função.", [
      "Substitua main.py e reinicie o servidor.",
      "Em /docs, use Try it out no POST /sessoes e envie um objeto com materia e minutos.",
      "Envie minutos igual a zero e examine a resposta de validação."
    ], "main.py", `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()


class Sessao(BaseModel):
    materia: str = Field(min_length=1)
    minutos: int = Field(ge=1, le=1440)


@app.post("/sessoes", status_code=201)
def receber(sessao: Sessao) -> Sessao:
    return sessao`, "Exija pelo menos dois caracteres na matéria.", "Ajuste min_length e faça um teste com apenas uma letra.", "Uma sessão válida retorna 201. Minutos zero retorna 422."]
  ]],
  ["Spring Boot", "java", "Controllers REST, records e parâmetros no Java.", "https://spring.io/guides/gs/rest-service", [
    ["Endpoint REST com record", "Spring Boot inicia o servidor e configura a serialização. Um record descreve os campos da resposta com pouco código.", [
      "Em start.spring.io gere um projeto Maven para Java, com JDK compatível e a dependência Spring Web. Use grupo com.example, artefato estudos e pacote com.example.estudos.",
      "Substitua src/main/java/com/example/estudos/EstudosApplication.java.",
      "Execute ./mvnw spring-boot:run no Linux/macOS ou mvnw.cmd spring-boot:run no Prompt do Windows. Abra http://localhost:8080/sessoes."
    ], "EstudosApplication.java", `package com.example.estudos;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class EstudosApplication {
    public static void main(String[] args) {
        SpringApplication.run(EstudosApplication.class, args);
    }

    @GetMapping("/sessoes")
    public Sessao[] listar() {
        return new Sessao[] { new Sessao("Java", 25), new Sessao("Git", 35) };
    }

    public record Sessao(String materia, int minutos) {}
}`, "Crie um endpoint para uma sessão de exemplo.", "Adicione outro método anotado com @GetMapping e devolva um record.", "GET /sessoes retorna um array JSON com dois objetos."],
    ["Parâmetro de consulta no Spring", "RequestParam liga um valor da URL ao argumento do método. O valor padrão permite consultar o endpoint sem informar a matéria.", [
      "Adicione o import e o método abaixo à classe anterior. O import fica no topo e o método dentro da classe.",
      "Reinicie o servidor Maven.",
      "Teste /resumo e /resumo?materia=git."
    ], "resumo.txt", `import org.springframework.web.bind.annotation.RequestParam;

// Dentro de EstudosApplication:
@GetMapping("/resumo")
public int total(@RequestParam(name = "materia", defaultValue = "") String materia) {
    int minutos = 0;
    for (Sessao sessao : listar()) {
        if (materia.isEmpty() || sessao.materia().equalsIgnoreCase(materia)) {
            minutos += sessao.minutos();
        }
    }
    return minutos;
}`, "Confira o total para uma matéria que não existe.", "O acumulador fica em zero quando nenhuma sessão corresponde.", "/resumo retorna 60 e /resumo?materia=git retorna 35."]
  ]],
  ["ASP.NET Core", "csharp", "Minimal APIs e respostas HTTP tipadas no .NET.", "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis", [
    ["Minimal API", "MapGet registra uma rota. Results.Ok constrói uma resposta 200 com o conteúdo serializado.", [
      "Com o SDK .NET 8 ou mais recente, execute dotnet new web -o EstudosApi.",
      "Entre em EstudosApi e substitua Program.cs.",
      "Execute dotnet run --no-launch-profile -- --urls http://127.0.0.1:5070 e abra /sessoes nesse endereço."
    ], "Program.cs", `var app = WebApplication.CreateBuilder(args).Build();
Sessao[] sessoes = [new("C#", 25), new("Git", 35)];

app.MapGet("/sessoes", () => Results.Ok(sessoes));
app.Run();

record Sessao(string Materia, int Minutos);`, "Inclua uma terceira sessão.", "Acrescente outro new com nome e minutos ao array.", "GET /sessoes retorna duas sessões em JSON."],
    ["Tipo de rota e recurso ausente", "A restrição int só aceita caminhos cujo id possa ser interpretado como inteiro. Results.NotFound devolve 404.", [
      "Substitua Program.cs pelo exemplo e reinicie o servidor.",
      "Abra /sessoes/1 e /sessoes/2 na porta 5070.",
      "Compare o status HTTP de ambos na aba Rede do navegador."
    ], "Program.cs", `var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/sessoes/{id:int}", IResult (int id) =>
    id == 1 ? Results.Ok(new Sessao("C#", 25)) : Results.NotFound());
app.Run();

record Sessao(string Materia, int Minutos);`, "Adicione GET /resumo para responder com um objeto que tenha total.", "Use Results.Ok(new { total = 60 }).", "O primeiro caminho retorna 200 e o segundo retorna 404."]
  ]],
  ["Gin", "go", "Roteamento HTTP e JSON no Go.", "https://gin-gonic.com/en/docs/quickstart/", [
    ["Rota e estrutura JSON", "Gin passa um Context à rota. Tags json definem os nomes das propriedades serializadas de uma struct.", [
      "Em uma pasta de prática, execute go mod init example.com/estudos e go get github.com/gin-gonic/gin.",
      "Salve main.go e execute go run .",
      "Abra http://127.0.0.1:8081/sessoes."
    ], "main.go", `package main

import (
    "log"
    "net/http"
    "github.com/gin-gonic/gin"
)

type Sessao struct {
    Materia string \`json:"materia"\`
    Minutos int    \`json:"minutos"\`
}

func main() {
    router := gin.Default()
    router.GET("/sessoes", func(c *gin.Context) {
        c.JSON(http.StatusOK, []Sessao{{"Go", 25}, {"Git", 35}})
    })
    log.Fatal(router.Run("127.0.0.1:8081"))
}`, "Acrescente uma sessão ao slice.", "Inclua outro par de matéria e duração dentro de []Sessao.", "A API retorna um array com os campos materia e minutos."],
    ["Parâmetros e códigos HTTP", "c.Param devolve texto. strconv.Atoi separa um identificador malformado de um número válido que não existe.", [
      "Substitua main.go e reinicie com go run .",
      "Consulte /sessoes/1 e /sessoes/2 na porta 8081.",
      "Consulte /sessoes/xyz e compare o código HTTP."
    ], "main.go", `package main

import (
    "log"
    "net/http"
    "strconv"
    "github.com/gin-gonic/gin"
)

func main() {
    router := gin.Default()
    router.GET("/sessoes/:id", func(c *gin.Context) {
        id, err := strconv.Atoi(c.Param("id"))
        if err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"erro": "id inválido"})
            return
        }
        if id != 1 {
            c.JSON(http.StatusNotFound, gin.H{"erro": "sessão inexistente"})
            return
        }
        c.JSON(http.StatusOK, gin.H{"materia": "Go", "minutos": 25})
    })
    log.Fatal(router.Run("127.0.0.1:8081"))
}`, "Adicione uma rota GET /resumo retornando um total.", "Use outro router.GET com gin.H{\"total\": 60}.", "Os caminhos retornam 200, 404 e 400, respectivamente."]
  ]],
  ["GTK 4", "c", "Aplicativos de desktop com widgets e sinais.", "https://docs.gtk.org/gtk4/getting_started.html", [
    ["Janela com GtkApplication", "A aplicação conecta uma função ao sinal activate. Essa função cria os widgets e apresenta a janela.", [
      "Em um desktop Linux com GTK 4 e GLib 2.74 ou superior, instale as ferramentas de desenvolvimento. Em Debian 12 ou Ubuntu 24.04, os pacotes são build-essential, pkg-config e libgtk-4-dev.",
      "Salve main.c. Em Bash, compile com cc main.c -o estudos $(pkg-config --cflags --libs gtk4).",
      "Execute ./estudos em uma sessão gráfica."
    ], "main.c", `#include <gtk/gtk.h>

static void ativar(GtkApplication *app, gpointer dados) {
    (void) dados;
    GtkWidget *janela = gtk_application_window_new(app);
    gtk_window_set_title(GTK_WINDOW(janela), "Estudos");
    gtk_window_set_default_size(GTK_WINDOW(janela), 320, 180);
    gtk_window_set_child(GTK_WINDOW(janela), gtk_label_new("Total: 60 min"));
    gtk_window_present(GTK_WINDOW(janela));
}

int main(int argc, char *argv[]) {
    GtkApplication *app = gtk_application_new("org.exemplo.estudos", G_APPLICATION_DEFAULT_FLAGS);
    g_signal_connect(app, "activate", G_CALLBACK(ativar), NULL);
    int status = g_application_run(G_APPLICATION(app), argc, argv);
    g_object_unref(app);
    return status;
}`, "Altere o tamanho inicial da janela.", "Passe largura e altura novas para gtk_window_set_default_size.", "Abre a janela Estudos com o texto Total: 60 min."],
    ["Compor widgets e reagir a um sinal", "GtkBox organiza filhos em sequência. O sinal clicked chama uma função que pode alterar outro widget recebido como argumento.", [
      "Em main.c, coloque a função atualizar antes de ativar.",
      "Substitua a linha de gtk_window_set_child da aula anterior pelo trecho indicado.",
      "Compile novamente e clique em Adicionar 15 min."
    ], "widgets.txt", `/* Antes da função ativar. */
static void atualizar(GtkButton *botao, gpointer rotulo) {
    (void) botao;
    gtk_label_set_text(GTK_LABEL(rotulo), "Total: 75 min");
}

/* Dentro de ativar, no lugar da chamada anterior de gtk_window_set_child. */
GtkWidget *caixa = gtk_box_new(GTK_ORIENTATION_VERTICAL, 8);
GtkWidget *rotulo = gtk_label_new("Total: 60 min");
GtkWidget *botao = gtk_button_new_with_label("Adicionar 15 min");
gtk_box_append(GTK_BOX(caixa), rotulo);
gtk_box_append(GTK_BOX(caixa), botao);
g_signal_connect(botao, "clicked", G_CALLBACK(atualizar), rotulo);
gtk_window_set_child(GTK_WINDOW(janela), caixa);`, "Faça clicar mais vezes acumular minutos.", "Guarde o total como estado da janela e use g_snprintf para formatar o texto.", "O primeiro clique troca o rótulo de 60 para 75 min."]
  ]],
  ["Qt Widgets", "cpp", "Janelas, layouts e sinais no C++.", "https://doc.qt.io/qt-6/gettingstarted.html", [
    ["Janela e layout vertical", "QApplication executa o laço de eventos. Widgets filhos são organizados por um layout, que ajusta a geometria quando a janela muda de tamanho.", [
      "Instale Qt 6 com um kit compatível e crie um projeto Qt Widgets Application no Qt Creator usando CMake.",
      "Substitua main.cpp do projeto pelo exemplo.",
      "Selecione o kit do desktop e execute o projeto."
    ], "main.cpp", `#include <QApplication>
#include <QLabel>
#include <QVBoxLayout>
#include <QWidget>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);
    QWidget janela;
    janela.setWindowTitle("Estudos");
    auto *layout = new QVBoxLayout(&janela);
    layout->addWidget(new QLabel("Qt: 25 min"));
    layout->addWidget(new QLabel("Git: 35 min"));
    janela.resize(320, 180);
    janela.show();
    return app.exec();
}`, "Adicione um rótulo com a soma das sessões.", "Crie um terceiro QLabel e adicione-o ao layout.", "Uma janela mostra duas linhas de sessões."],
    ["Sinais, slots e lambdas", "QObject::connect liga um sinal a uma ação. A lambda abaixo atualiza o rótulo sempre que clicked é emitido.", [
      "Substitua main.cpp do projeto anterior.",
      "Execute pelo Qt Creator.",
      "Clique duas vezes no botão e compare o total com o estado inicial."
    ], "main.cpp", `#include <QApplication>
#include <QLabel>
#include <QPushButton>
#include <QVBoxLayout>
#include <QWidget>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);
    int minutos = 60;
    QWidget janela;
    auto *layout = new QVBoxLayout(&janela);
    auto *rotulo = new QLabel("Total: 60 min");
    auto *botao = new QPushButton("Adicionar 15 min");
    layout->addWidget(rotulo);
    layout->addWidget(botao);
    QObject::connect(botao, &QPushButton::clicked, rotulo, [&minutos, rotulo] {
        minutos += 15;
        rotulo->setText(QString("Total: %1 min").arg(minutos));
    });
    janela.show();
    return app.exec();
}`, "Troque o botão para acrescentar 10 minutos.", "Altere o texto do botão e o incremento da lambda.", "O total começa em 60 e chega a 90 após dois cliques."]
  ]],
  ["Jetpack Compose", "kotlin", "Interfaces Android e estado observável com Kotlin.", "https://developer.android.com/develop/ui/compose/setup", [
    ["Primeira função composable", "Uma função com @Composable descreve uma parte da tela. setContent conecta essa descrição à Activity.", [
      "No Android Studio, crie um projeto Empty Activity com Compose e defina o pacote com.example.estudos.",
      "Substitua MainActivity.kt pelo exemplo e aguarde a sincronização do Gradle.",
      "Execute em um emulador ou aparelho Android."
    ], "MainActivity.kt", `package com.example.estudos

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { Painel() } }
    }
}

@Composable
fun Painel() {
    Column {
        Text("Kotlin: 25 min")
        Text("Git: 35 min")
    }
}`, "Acrescente um Text para o total.", "Coloque Text dentro da Column depois das outras linhas.", "O aplicativo mostra duas sessões em uma coluna."],
    ["Estado, clique e recomposição", "mutableIntStateOf permite observar alterações. remember preserva o estado enquanto o componente permanece na composição.", [
      "No MainActivity.kt anterior, adicione os imports e substitua somente a função Painel.",
      "Execute novamente e toque no botão.",
      "Compare o valor inicial e o valor após dois toques."
    ], "Painel.txt", `import androidx.compose.material3.Button
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember

@Composable
fun Painel() {
    val minutos = remember { mutableIntStateOf(60) }
    Column {
        Text("Total: " + minutos.intValue + " min")
        Button(onClick = { minutos.intValue += 15 }) {
            Text("Adicionar 15 min")
        }
    }
}`, "Preserve o total ao girar o aparelho.", "Pesquise rememberSaveable e armazene o valor simples em um estado salvável.", "A tela muda de 60 para 75 e depois para 90 min."]
  ]],
  ["SwiftUI", "swift", "Views declarativas e estado em apps Apple.", "https://developer.apple.com/tutorials/swiftui", [
    ["Lista e views", "Uma View declara sua aparência na propriedade body. ForEach usa o id para identificar linhas de uma coleção.", [
      "No Xcode para macOS, crie um projeto iOS App com SwiftUI.",
      "Substitua ContentView.swift e execute no simulador.",
      "Confira cada linha da lista."
    ], "ContentView.swift", `import SwiftUI

struct Sessao: Identifiable {
    let id: Int
    let materia: String
    let minutos: Int
}

struct ContentView: View {
    let sessoes = [Sessao(id: 1, materia: "Swift", minutos: 25),
                   Sessao(id: 2, materia: "Git", minutos: 35)]

    var body: some View {
        List(sessoes) { sessao in
            Text(sessao.materia + ": " + String(sessao.minutos) + " min")
        }
    }
}`, "Adicione uma terceira linha com id diferente.", "Inclua novo Sessao no array.", "O simulador mostra as linhas Swift: 25 min e Git: 35 min."],
    ["Estado com @State", "Uma propriedade @State pertence à view. Ao mudar seu valor, SwiftUI atualiza o corpo que o utiliza.", [
      "Substitua ContentView.swift pelo exemplo.",
      "Rode no simulador e toque no botão.",
      "Confirme que o texto usa a mesma propriedade que o botão atualiza."
    ], "ContentView.swift", `import SwiftUI

struct ContentView: View {
    @State private var minutos = 60

    var body: some View {
        VStack(spacing: 16) {
            Text("Total: " + String(minutos) + " min")
            Button("Adicionar 15 min") { minutos += 15 }
        }
        .padding()
    }
}`, "Crie um botão para reiniciar o total.", "Use Button com uma ação que atribui 0 à propriedade.", "O primeiro toque altera o total de 60 para 75 min."]
  ]],
  ["Flutter", "dart", "Widgets Material e estado local com Dart.", "https://docs.flutter.dev/get-started", [
    ["Widgets e composição", "Flutter organiza a interface em uma árvore de widgets. MaterialApp configura o aplicativo e Scaffold estrutura uma tela Material.", [
      "Instale Flutter e execute flutter doctor. Prepare um dispositivo ou navegador compatível.",
      "Execute flutter create estudos_flutter. Entre em estudos_flutter e substitua lib/main.dart.",
      "Execute flutter run, selecionando o dispositivo. Com Chrome disponível, você pode usar flutter run -d chrome."
    ], "main.dart", `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(
  home: Scaffold(
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [Text('Flutter: 25 min'), Text('Git: 35 min')],
      ),
    ),
  ),
));`, "Acrescente uma linha de total.", "Inclua um terceiro Text na lista children.", "A tela centraliza duas linhas de sessões."],
    ["StatefulWidget e setState", "O objeto State guarda valores mutáveis. setState solicita uma nova execução de build depois da alteração.", [
      "Substitua lib/main.dart no mesmo projeto.",
      "Reinicie a execução com flutter run e clique no botão.",
      "Verifique se o rótulo reflete o valor atualizado."
    ], "main.dart", `import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: Painel()));

class Painel extends StatefulWidget {
  const Painel({super.key});

  @override
  State<Painel> createState() => _PainelState();
}

class _PainelState extends State<Painel> {
  int minutos = 60;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Total: ' + minutos.toString() + ' min'),
            ElevatedButton(
              onPressed: () => setState(() { minutos += 15; }),
              child: const Text('Adicionar 15 min'),
            ),
          ],
        ),
      ),
    );
  }
}`, "Mostre o número de adições na tela.", "Mantenha outro campo inteiro e atualize os dois campos no mesmo setState.", "O primeiro clique muda a tela de 60 para 75 min."]
  ]],
  ["dbt Core + DuckDB", "sql", "Modelos SQL, dependências e testes de dados.", "https://docs.getdbt.com/docs/local/connect-data-platform/duckdb-setup", [
    ["Seu primeiro modelo SQL", "dbt organiza consultas SQL em modelos e executa o SQL no banco. DuckDB pode guardar as tabelas e views em um arquivo local.", [
      "Em um ambiente virtual ativo, execute python -m pip install dbt-duckdb. Crie uma pasta de prática com a subpasta models.",
      'Na pasta de prática, crie dbt_project.yml com {"name":"estudos","version":"1.0.0","config-version":2,"profile":"estudos"}. Crie profiles.yml com {"estudos":{"target":"dev","outputs":{"dev":{"type":"duckdb","path":"estudos.duckdb"}}}}. A sintaxe JSON também vale nesses dois arquivos YAML.',
      "Salve o exemplo em models/sessoes.sql. Execute dbt run --profiles-dir . e depois dbt show --select sessoes --profiles-dir ."
    ], "sessoes.sql", `select 'SQL' as materia, 25 as minutos
union all
select 'Python', 35
union all
select 'SQL', 15`, "Inclua uma sessão de Git.", "Acrescente outro UNION ALL com duas colunas.", "O modelo apresenta três linhas com matéria e minutos."],
    ["Dependências com ref e testes", "ref registra que um modelo depende de outro e resolve o nome da relação. Um teste SQL singular falha quando a consulta retorna linhas.", [
      "Mantenha models/sessoes.sql. Salve o exemplo abaixo em models/resumo.sql.",
      "Execute dbt run --profiles-dir . e dbt show --select resumo --profiles-dir .",
      "Crie tests/minutos_positivos.sql com SELECT * FROM {{ ref('resumo') }} WHERE total_minutos <= 0 e rode dbt test --profiles-dir ."
    ], "resumo.sql", `select materia, sum(minutos) as total_minutos
from {{ ref('sessoes') }}
group by materia`, "Insira uma sessão de -50 minutos para SQL na origem e rode dbt build --profiles-dir .", "O teste deve encontrar o total negativo da linha SQL. Remova a linha para voltar ao caso válido.", "A ordem das linhas pode variar. SQL soma 40, Python soma 35 e o teste passa."]
  ]],
  ["Modelo de objetos do Excel", "vba", "Automação de tabelas com a API nativa do Excel.", "https://learn.microsoft.com/pt-br/office/vba/api/overview/excel", [
    ["Acessar uma tabela pela API", "ListObject representa uma tabela. ListRows.Add cria uma linha dentro da tabela preservando o vínculo aos seus cabeçalhos.", [
      "No Excel para computador, crie uma pasta de prática .xlsm. Na primeira planilha, escreva Materia e Minutos em A1 e B1.",
      "Selecione A1:B1, insira uma tabela com cabeçalhos e dê a ela o nome tblSessoes.",
      "No Editor do VBA, cole o código em um módulo padrão ou importe o .bas. Execute AdicionarSessao. Se a tabela tiver uma linha vazia, remova-a antes do exercício seguinte."
    ], "AdicionarSessao.bas", `Option Explicit

Public Sub AdicionarSessao()
    Dim tabela As ListObject
    Dim sessao As ListRow

    Set tabela = ThisWorkbook.Worksheets(1).ListObjects("tblSessoes")
    Set sessao = tabela.ListRows.Add
    sessao.Range.Cells(1, 1).Value2 = "VBA"
    sessao.Range.Cells(1, 2).Value2 = 25
End Sub`, "Inclua uma sessão de Git de 35 minutos.", "Duplique o procedimento com outro nome ou preencha uma segunda linha manualmente.", "A macro acrescenta VBA | 25 à tabela."],
    ["Somar uma coluna pelo Excel", "ListColumns encontra uma coluna pelo cabeçalho. DataBodyRange aponta para as células que contêm dados e retorna Nothing se a tabela estiver vazia.", [
      "Mantenha a tabela tblSessoes com o cabeçalho Minutos e registre 25 e 35 nas duas linhas.",
      "Cole a macro em outro módulo padrão ou importe o .bas.",
      "Abra a Janela Imediata com Ctrl + G e execute MostrarTotal."
    ], "MostrarTotal.bas", `Option Explicit

Public Sub MostrarTotal()
    Dim tabela As ListObject
    Dim duracoes As Range
    Dim total As Double

    Set tabela = ThisWorkbook.Worksheets(1).ListObjects("tblSessoes")
    Set duracoes = tabela.ListColumns("Minutos").DataBodyRange
    If Not duracoes Is Nothing Then
        total = Application.WorksheetFunction.Sum(duracoes)
    End If
    Debug.Print "Total: " & total & " min"
End Sub`, "Teste com a tabela vazia e depois com mais uma sessão de 15 minutos.", "Remova as linhas de dados sem excluir a tabela. Recrie as duas sessões iniciais antes de adicionar a terceira.", "A Janela Imediata mostra 60 min inicialmente e 0 min com a tabela vazia."]
  ]]
];
