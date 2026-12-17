# Implementação do projeto Python

Nesta etapa você prepara um ambiente Python, aprende a usar Requests e Pydantic e implementa um programa para
coletar, validar e relatar solicitações.

| Arquivo ou pasta | Finalidade |
|---|---|
| [`guia-projeto.md`](guia-projeto.md) | Enunciado, requisitos, pistas e critérios de conclusão |
| [`preparacao.ipynb`](preparacao.ipynb) | Quatro questões sobre Requests e Pydantic |
| `solucao/` | Arquivos iniciais com tarefas para você completar: [`coleta.py`](solucao/coleta.py), [`validacao.py`](solucao/validacao.py), [`relatorio.py`](solucao/relatorio.py), [`executar.py`](solucao/executar.py) |

!!! info "Material de apoio na Pi lib"
    [Ambientes virtuais Python e uv](https://pijunior-ufmg.github.io/pi-lib/tools/python-uv/) e [Python: Fundamentos](https://pijunior-ufmg.github.io/pi-lib/fundamentos/python/).

## Preparar o ambiente

Instale o [`uv`](https://docs.astral.sh/uv/) (ele baixa o Python 3.12 se precisar). Depois, **no seu fork**, crie a pasta do módulo e o projeto:

```bash
mkdir -p entregas/<seu-nome>/python/modulo-02/src
cd entregas/<seu-nome>/python/modulo-02
uv init --bare
uv add requests pydantic
uv add --dev ipykernel
```

Isso cria `pyproject.toml`, `uv.lock` e o ambiente `.venv` **dentro da pasta do módulo**. Rode todos os comandos a partir dela.

## Fazer as questões de preparação

No nivelamento, você usou o Colab. Daqui em diante, o trabalho passa para o seu computador. Siga
[Do Colab para o VS Code](https://pijunior-ufmg.github.io/pi-lib/tools/jupyter-notebook/#3-do-colab-para-o-vs-code) para abrir o notebook com o Python do projeto.

Baixe o [`preparacao.ipynb`](preparacao.ipynb) e abra no VS Code (extensões Python e Jupyter), escolhendo o Python do `.venv` como kernel. Execute a resposta e depois a verificação em cada questão.

## Implementar o projeto

Leia o [guia do projeto](guia-projeto.md) e complete os arquivos de `solucao/`. A fonte de dados já está online:

- [Página da atividade](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/).
- [API de solicitações](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/api/solicitacoes).

Copie os arquivos de `solucao/` para `entregas/<seu-nome>/python/modulo-02/src/` e complete as etapas lá. Para executar, **a partir da pasta do módulo**:

```bash
uv run src/executar.py
```

Os arquivos iniciais contêm TODOs e levantam `NotImplementedError` até você implementar as etapas. Para usar uma cópia local da API, consulte o `servidor/README.md` (na raiz do repositório).
