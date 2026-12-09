# Implementação do projeto Python

Nesta etapa você prepara um ambiente Python, aprende a usar Requests e Pydantic e implementa um programa para
coletar, validar e relatar solicitações.

| Arquivo ou pasta | Finalidade |
|---|---|
| `guia-projeto.md` | Enunciado, requisitos, pistas e critérios de conclusão |
| `preparacao.ipynb` | Quatro questões sobre Requests e Pydantic |
| `solucao/` | Arquivos iniciais com tarefas para você completar |
| `requirements.txt` (raiz do repositório) | Dependências Python desta etapa |

## Preparar o ambiente

Instale Python 3.10 ou mais recente. Abra o terminal na raiz do repositório e use os comandos do seu sistema
operacional.

Windows (PowerShell ou Prompt de Comando):

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Se `py` não estiver disponível, tente `python -m venv .venv` com Python 3.10+.

macOS ou Linux (Terminal):

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt
```

Se o Linux informar ausência de `venv` ou `ensurepip`, instale os componentes `venv` e `pip` da sua versão de
Python pelo gerenciador da distribuição. Em Debian/Ubuntu, normalmente são `python3-venv` e `python3-pip`.

## Fazer as questões de preparação

Abra `preparacao.ipynb` no VS Code com as extensões Python e Jupyter. Para executar o notebook localmente,
instale o `ipykernel` no ambiente.

Windows:

```powershell
.\.venv\Scripts\python.exe -m pip install ipykernel
```

macOS ou Linux:

```bash
./.venv/bin/python -m pip install ipykernel
```

Selecione o Python de `.venv` como kernel. Execute a resposta e depois sua verificação em cada questão.

## Implementar o projeto

Leia `guia-projeto.md` e complete os arquivos de `solucao/`. A fonte de dados já está online:

- [Página da atividade](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/).
- [API de solicitações](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/api/solicitacoes).

Copie os arquivos de `solucao/` para a sua pasta `entregas/<seu-nome>/implementacao/src/` e complete as etapas
lá. Depois de implementar, execute o programa a partir dessa pasta.

Windows:

```powershell
.\.venv\Scripts\python.exe executar.py
```

macOS ou Linux:

```bash
./.venv/bin/python executar.py
```

Os arquivos iniciais contêm TODOs e levantam `NotImplementedError` até você implementar as etapas. Siga o guia
para organizar a coleta, a validação, o relatório e a nota de entrega.

Para usar uma cópia local da API, consulte o `servidor/README.md` (na raiz do repositório).
