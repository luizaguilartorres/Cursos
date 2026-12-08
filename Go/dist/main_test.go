package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"sync"
	"testing"
)

func chamada(rotas http.Handler, metodo, caminho, corpo string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(metodo, caminho, strings.NewReader(corpo))
	if metodo == http.MethodPost {
		req.Header.Set("Content-Type", "application/json")
	}
	res := httptest.NewRecorder()
	rotas.ServeHTTP(res, req)
	return res
}

func TestRegistroEPersistencia(t *testing.T) {
	caminho := filepath.Join(t.TempDir(), "sessoes.json")
	diario, err := abrirDiario(caminho)
	if err != nil {
		t.Fatal(err)
	}
	rotas := criarRotas(diario)
	req := chamada(rotas, http.MethodPost, "/sessoes", `{"materia":"Go","minutos":35}`)
	if req.Code != http.StatusCreated || req.Header().Get("Location") != "/sessoes/1" {
		t.Fatalf("criação: %d / %s", req.Code, req.Body.String())
	}

	reaberto, err := abrirDiario(caminho)
	if err != nil {
		t.Fatal(err)
	}
	res := chamada(criarRotas(reaberto), http.MethodGet, "/sessoes/1", "")
	var sessao Sessao
	if err := json.NewDecoder(res.Body).Decode(&sessao); err != nil {
		t.Fatal(err)
	}
	if res.Code != http.StatusOK || sessao != (Sessao{ID: 1, Materia: "Go", Minutos: 35}) {
		t.Fatalf("sessão reaberta: %d / %+v", res.Code, sessao)
	}
}

func TestInvalidosEInexistente(t *testing.T) {
	diario, err := abrirDiario(filepath.Join(t.TempDir(), "sessoes.json"))
	if err != nil {
		t.Fatal(err)
	}
	rotas := criarRotas(diario)
	for _, corpo := range []string{`{"materia":"Go","minutos":0}`, `{"materia":}`} {
		res := chamada(rotas, http.MethodPost, "/sessoes", corpo)
		if res.Code != http.StatusBadRequest {
			t.Fatalf("entrada inválida: %q, status %d", corpo, res.Code)
		}
	}
	res := chamada(rotas, http.MethodGet, "/sessoes/99", "")
	if res.Code != http.StatusNotFound || len(diario.listar()) != 0 {
		t.Fatalf("busca: %d; sessões: %v", res.Code, diario.listar())
	}
}

func TestResumoConcorrente(t *testing.T) {
	diario, err := abrirDiario(filepath.Join(t.TempDir(), "sessoes.json"))
	if err != nil {
		t.Fatal(err)
	}
	rotas := criarRotas(diario)
	var grupo sync.WaitGroup
	for range 4 {
		grupo.Add(1)
		go func() {
			defer grupo.Done()
			res := chamada(rotas, http.MethodPost, "/sessoes", `{"materia":"Go","minutos":10}`)
			if res.Code != http.StatusCreated {
				t.Errorf("cadastro concorrente: %d, %s", res.Code, res.Body.String())
			}
		}()
	}
	grupo.Wait()

	res := chamada(rotas, http.MethodGet, "/resumo", "")
	var resumo struct {
		Total      int            `json:"total"`
		PorMateria map[string]int `json:"por_materia"`
	}
	if err := json.NewDecoder(res.Body).Decode(&resumo); err != nil {
		t.Fatal(err)
	}
	if res.Code != http.StatusOK || resumo.Total != 40 || resumo.PorMateria["Go"] != 40 {
		t.Fatalf("resumo: %d / %+v", res.Code, resumo)
	}
}
