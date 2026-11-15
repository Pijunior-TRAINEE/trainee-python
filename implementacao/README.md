# Implementação do projeto Python

Nesta etapa você prepara um ambiente Python, aprende a usar Requests e
Pydantic e implementa um programa para coletar, validar e relatar solicitações.

| Arquivo ou pasta | Finalidade |
|---|---|
| `guia-projeto.md` | Enunciado, requisitos, pistas e critérios de conclusão |
| `preparacao.ipynb` | Quatro questões sobre Requests e Pydantic |
| `solucao/` | Arquivos iniciais com tarefas para você completar |
| `requirements.txt` | Dependências Python desta etapa |

## Preparar o ambiente

Instale Python 3.10 ou mais recente. Abra o terminal nesta pasta e use os
comandos do seu sistema operacional.

Windows, no PowerShell ou Prompt de Comando

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Se `py` não estiver disponível, tente `python -m venv .venv` com Python 3.10+.

macOS ou Linux, no Terminal

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt
```

Se o Linux informar ausência de `venv` ou `ensurepip`, instale os componentes
venv e pip da sua versão de Python pelo gerenciador da distribuição.
Em Debian/Ubuntu, normalmente são `python3-venv` e `python3-pip`.

Se recebeu as três partes juntas, também pode instalar o `requirements.txt`
da raiz da entrega com o Python do seu ambiente virtual.

## Fazer as questões de preparação

Abra `preparacao.ipynb` no VS Code com as extensões Python e Jupyter.
Para executar o notebook localmente, instale ipykernel no ambiente.

Windows

```powershell
.\.venv\Scripts\python.exe -m pip install ipykernel
```

macOS ou Linux

```bash
./.venv/bin/python -m pip install ipykernel
```

Selecione o Python de `.venv` como kernel. Execute a resposta e depois sua
verificação em cada questão.

## Implementar o projeto

Leia `guia-projeto.md` e complete os arquivos em `solucao/`.
A fonte de dados já está online.

- [Página da atividade](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/).
- [API de solicitações](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/api/solicitacoes).

Depois de implementar, execute seu programa a partir desta pasta.

Windows

```powershell
.\.venv\Scripts\python.exe solucao/executar.py
```

macOS ou Linux

```bash
./.venv/bin/python solucao/executar.py
```

Os arquivos iniciais contêm TODOs e levantam `NotImplementedError` até você
implementar as etapas. Siga o guia para organizar a coleta, a validação, o
relatório e a nota de entrega.
