# trainee-python

Material didático (MkDocs, tema Material) e repositório de entregas do Programa de Trainee da diretoria de Projetos da **Pi Júnior UFMG**, trilha de **Python**.

A trilha tem duas partes: um **nivelamento** (notebook de fundamentos) e uma **implementação** (programa que coleta, valida e relata solicitações de uma API), além de um **servidor** auxiliar que fornece os dados fictícios do desafio.

Acesse o conteúdo formatado online: **[trainee-python](https://pijunior-trainee.github.io/trainee-python/).**

---

## Como entregar suas atividades (Fluxo de Fork + Pull Request)

Você **não** deve alterar os arquivos de `docs/` (material didático). Suas entregas ficam isoladas na sua pasta pessoal em `entregas/`.

### Passo a passo

1. **Faça um Fork** deste repositório para a sua conta pessoal.
2. **Clone o seu fork** e crie uma branch:
```bash
   git clone https://github.com/<seu-usuario>/trainee-python.git
   cd trainee-python
   git checkout -b feat/python-<seu-nome>
```
3. **Crie a estrutura da sua entrega** dentro de `entregas/<seu-nome>/`:

```text
entregas/<seu-nome>/
├── nivelamento/
│   └── nivelamento.ipynb      # notebook respondido (você completa)
└── implementacao/
    ├── src/                   # coleta.py, validacao.py, relatorio.py, executar.py
    ├── entregaveis/           # relatório gerado e nota de entrega
    ├── docs/nota-python.md    # nota em Markdown
    └── README.md              # como reproduzir a execução
```

4. **Commit e Push** seguindo Conventional Commits e abra um **Pull Request** para a `main`.

> Os entregáveis são **criados por você** — não há arquivo pronto. Copie os arquivos de `docs/implementacao/solucao/` para a sua pasta e complete as etapas lá.

---

## Estrutura do repositório

```text
.
├── .github/                  # Workflows de CI/Pages e template de Pull Request
├── docs/                     # Material didático publicado no GitHub Pages (não alterar nas entregas)
│   ├── index.md              # Visão geral da trilha e "como entregar"
│   ├── nivelamento/          # Nivelamento (notebook + instruções)
│   └── implementacao/        # Implementação (guia + preparação + solução inicial)
├── servidor/                 # Site/API auxiliar (Cloudflare Workers) com os dados fictícios
├── entregas/                 # Diretório exclusivo para as entregas dos trainees via Fork + PR
│   └── .gitkeep
├── interno/                  # Material da equipe (não publicado no site)
│   ├── template-modulo-pi.md # Template para escrever módulos
│   ├── pendencias.md         # Pendências antes de publicar
│   └── respostas-pesquisa.md # Respostas esperadas (uso interno — não commitar)
├── requirements.txt          # Dependências Python do desafio (requests, pydantic)
├── mkdocs.yml                # Configuração do MkDocs
├── pyproject.toml            # Dependências do site (uv)
├── .python-version
└── README.md
```

> **`interno/` é material da equipe.** Não é publicado pelo MkDocs. Em especial, `respostas-pesquisa.md`
> contém respostas esperadas e **não deve ser commitado** — adicione `interno/` ao `.gitignore`.

---

## Dependências (dois ambientes)

Este repositório mistura **documentação** e **desafio de código**, então há dois conjuntos de dependências:

- **Site (MkDocs):** gerenciado com `uv` (`pyproject.toml`).
- **Desafio Python:** gerenciado com `pip` (`requirements.txt` — `requests` e `pydantic`).

### Rodar a documentação localmente (com uv)

```bash
uv sync
uv run mkdocs serve
```
O site abre em `http://127.0.0.1:8000`. Para validar como a CI faz:
```bash
uv run mkdocs build --strict
```

### Rodar o desafio localmente (com pip)

Siga o [guia da implementação](docs/implementacao/index.md) para criar o ambiente virtual e instalar o
`requirements.txt`.

---

## Escrevendo um novo módulo

1. Copie `interno/template-modulo-pi.md` para `docs/implementacao/` (ou uma nova pasta em `docs/`).
2. Preencha o frontmatter e as seções obrigatórias (mapa do conceito → mínimo → desafio → pergunta de pesquisa → entregável).
3. Adicione o módulo ao `nav` do `mkdocs.yml`.
4. Rode `uv run mkdocs build --strict` para validar antes de abrir o PR.
