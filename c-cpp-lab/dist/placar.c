#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { MAX_JOGADORES = 100, MAX_NOME = 63, MAX_PONTOS = 1000 };

typedef struct {
    char nome[MAX_NOME + 1];
    int pontos;
} Jogador;

static int ler_registro(char *linha, Jogador *jogador) {
    char *separador = strchr(linha, ';');
    if (separador == NULL) {
        return 0;
    }
    *separador = '\0';
    const char *texto = separador + 1;
    size_t tamanho = strlen(linha);
    size_t quantidade = strlen(texto);
    if (tamanho == 0 || tamanho > MAX_NOME || quantidade == 0 || quantidade > 4) {
        return 0;
    }
    if (strspn(texto, "0123456789") != quantidade) {
        return 0;
    }
    int pontos = (int)strtol(texto, NULL, 10);
    if (pontos > MAX_PONTOS) {
        return 0;
    }
    memcpy(jogador->nome, linha, tamanho + 1);
    jogador->pontos = pontos;
    return 1;
}

static int comparar(const void *esquerda, const void *direita) {
    const Jogador *a = esquerda;
    const Jogador *b = direita;
    if (a->pontos != b->pontos) {
        return a->pontos > b->pontos ? -1 : 1;
    }
    return strcmp(a->nome, b->nome);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        fprintf(stderr, "Uso: placar-c placar.txt\n");
        return EXIT_FAILURE;
    }

    FILE *entrada = fopen(argv[1], "r");
    if (entrada == NULL) {
        perror("Não foi possível abrir o placar");
        return EXIT_FAILURE;
    }

    Jogador jogadores[MAX_JOGADORES];
    size_t total = 0;
    char linha[128];
    while (fgets(linha, sizeof linha, entrada) != NULL) {
        size_t fim = strcspn(linha, "\r\n");
        if ((linha[fim] == '\0' && !feof(entrada)) ||
            total == MAX_JOGADORES) {
            fputs("Linha muito longa ou limite de jogadores atingido.\n", stderr);
            fclose(entrada);
            return EXIT_FAILURE;
        }
        linha[fim] = '\0';
        if (!ler_registro(linha, &jogadores[total])) {
            fprintf(stderr, "Registro inválido na linha %zu.\n", total + 1);
            fclose(entrada);
            return EXIT_FAILURE;
        }
        total++;
    }
    int falha_leitura = ferror(entrada);
    if (fclose(entrada) != 0 || falha_leitura) {
        fputs("Falha de leitura do placar.\n", stderr);
        return EXIT_FAILURE;
    }

    qsort(jogadores, total, sizeof jogadores[0], comparar);
    puts("Classificação");
    for (size_t i = 0; i < total; i++) {
        printf("%zu. %s · %d pontos\n", i + 1, jogadores[i].nome, jogadores[i].pontos);
    }
    return EXIT_SUCCESS;
}
