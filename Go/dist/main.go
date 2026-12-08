package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

type Sessao struct {
	ID      int    `json:"id"`
	Materia string `json:"materia"`
	Minutos int    `json:"minutos"`
}

type Cadastro struct {
	Materia string `json:"materia"`
	Minutos int    `json:"minutos"`
}

type Diario struct {
	caminho string
	mu      sync.RWMutex
	sessoes []Sessao
}

func validar(c Cadastro) bool {
	return strings.TrimSpace(c.Materia) != "" && utf8.RuneCountInString(c.Materia) <= 80 &&
		c.Minutos >= 1 && c.Minutos <= 1440
}

func abrirDiario(caminho string) (*Diario, error) {
	d := &Diario{caminho: caminho, sessoes: []Sessao{}}
	dados, err := os.ReadFile(caminho)
	if errors.Is(err, os.ErrNotExist) {
		return d, nil
	}
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(dados, &d.sessoes); err != nil {
		return nil, fmt.Errorf("ler sessões: %w", err)
	}
	if d.sessoes == nil {
		return nil, errors.New("o arquivo precisa conter uma lista de sessões")
	}
	for i, s := range d.sessoes {
		if s.ID != i+1 || !validar(Cadastro{s.Materia, s.Minutos}) {
			return nil, fmt.Errorf("sessão inválida na posição %d", i+1)
		}
	}
	return d, nil
}

func (d *Diario) listar() []Sessao {
	d.mu.RLock()
	defer d.mu.RUnlock()
	return slices.Clone(d.sessoes)
}

func (d *Diario) buscar(id int) (Sessao, bool) {
	d.mu.RLock()
	defer d.mu.RUnlock()
	if id < 1 || id > len(d.sessoes) {
		return Sessao{}, false
	}
	return d.sessoes[id-1], true
}

func (d *Diario) registrar(c Cadastro) (Sessao, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	s := Sessao{ID: len(d.sessoes) + 1, Materia: c.Materia, Minutos: c.Minutos}
	atualizadas := append(slices.Clone(d.sessoes), s)
	if err := gravar(d.caminho, atualizadas); err != nil {
		return Sessao{}, err
	}
	d.sessoes = atualizadas
	return s, nil
}

func gravar(caminho string, sessoes []Sessao) error {
	arquivo, err := os.CreateTemp(filepath.Dir(caminho), "estudos-*.json")
	if err != nil {
		return err
	}
	nome := arquivo.Name()
	defer os.Remove(nome)

	enc := json.NewEncoder(arquivo)
	enc.SetIndent("", "  ")
	errEscrita := enc.Encode(sessoes)
	errFechar := arquivo.Close()
	if errEscrita != nil {
		return errEscrita
	}
	if errFechar != nil {
		return errFechar
	}
	return os.Rename(nome, caminho)
}

func enviarJSON(w http.ResponseWriter, status int, valor any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(valor)
}

func enviarErro(w http.ResponseWriter, status int, mensagem string) {
	enviarJSON(w, status, map[string]string{"erro": mensagem})
}

func criarRotas(d *Diario) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /sessoes", func(w http.ResponseWriter, r *http.Request) {
		enviarJSON(w, http.StatusOK, d.listar())
	})
	mux.HandleFunc("GET /sessoes/{id}", func(w http.ResponseWriter, r *http.Request) {
		id, err := strconv.Atoi(r.PathValue("id"))
		if err != nil || id < 1 {
			enviarErro(w, http.StatusBadRequest, "Informe um ID inteiro positivo.")
			return
		}
		sessao, ok := d.buscar(id)
		if !ok {
			enviarErro(w, http.StatusNotFound, "Sessão não encontrada.")
			return
		}
		enviarJSON(w, http.StatusOK, sessao)
	})
	mux.HandleFunc("POST /sessoes", func(w http.ResponseWriter, r *http.Request) {
		tipo, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
		if err != nil || tipo != "application/json" {
			enviarErro(w, http.StatusUnsupportedMediaType, "Envie application/json.")
			return
		}
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096))
		dec.DisallowUnknownFields()
		var cadastro Cadastro
		if err := dec.Decode(&cadastro); err != nil || dec.Decode(new(any)) != io.EOF {
			enviarErro(w, http.StatusBadRequest, "O corpo precisa conter um objeto JSON válido.")
			return
		}
		cadastro.Materia = strings.TrimSpace(cadastro.Materia)
		if !validar(cadastro) {
			enviarErro(w, http.StatusBadRequest, "Informe uma matéria de até 80 caracteres e de 1 a 1440 minutos.")
			return
		}
		sessao, err := d.registrar(cadastro)
		if err != nil {
			log.Print(err)
			enviarErro(w, http.StatusInternalServerError, "Não foi possível guardar a sessão.")
			return
		}
		w.Header().Set("Location", "/sessoes/"+strconv.Itoa(sessao.ID))
		enviarJSON(w, http.StatusCreated, sessao)
	})
	mux.HandleFunc("GET /resumo", func(w http.ResponseWriter, r *http.Request) {
		total := 0
		porMateria := map[string]int{}
		for _, sessao := range d.listar() {
			total += sessao.Minutos
			porMateria[sessao.Materia] += sessao.Minutos
		}
		enviarJSON(w, http.StatusOK, map[string]any{"total": total, "por_materia": porMateria})
	})
	return mux
}

func main() {
	caminho := "sessoes.json"
	if len(os.Args) > 1 {
		caminho = os.Args[1]
	}
	diario, err := abrirDiario(caminho)
	if err != nil {
		log.Fatal(err)
	}
	servidor := &http.Server{
		Addr:              "127.0.0.1:8080",
		Handler:           criarRotas(diario),
		ReadHeaderTimeout: 5 * time.Second,
	}
	fmt.Println("API disponível em http://127.0.0.1:8080/")
	log.Fatal(servidor.ListenAndServe())
}
