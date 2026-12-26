# trainee-python

Material didático (MkDocs, tema Material) e repositório de entregas do Programa de Trainee da diretoria de Projetos da **Pi Júnior UFMG**, trilha de **Python**.

A trilha tem duas partes: um **nivelamento** (notebook de fundamentos) e uma **implementação** (programa que coleta, valida e relata solicitações de uma API), além de um **servidor** auxiliar que fornece os dados fictícios do desafio.

Acesse o conteúdo formatado online: **[trainee-python](https://pijunior-trainee.github.io/trainee-python/).**

---

## Como entregar

O passo a passo com prints, o modelo da nota e como é o retorno estão em [**como entregar**](https://pijunior-ufmg.github.io/pi-lib/tools/como-entregar/), na Pi lib. Primeira vez com fork e Pull Request? Faça antes o [pi-treino](https://github.com/Pijunior-TRAINEE/pi-treino).

### Padrão desta trilha

| Item | Padrão |
|---|---|
| Pasta | `entregas/<seu-nome>/python/modulo-0X/` |
| Nota | `docs/nota-m0X.md` |
| Branch | `feat/python-m0X-<seu-nome>` |
| Commit e título do PR | `feat(python-m0X): descrição curta` |
| Ambiente Python | `uv`, Python `>=3.12` |

`<seu-nome>` é `nome-sobrenome`, em minúsculas e sem acentos.

- Altere só a sua pasta em `entregas/`. Nunca mexa em `docs/` (material didático).
- Módulo 01 = nivelamento (`src/nivelamento.ipynb`); módulo 02 = implementação. Dependências do módulo 02 com `uv` (veja o [guia](docs/implementacao/index.md)).

### Rodar a documentação localmente (com uv)

```bash
uv sync
uv run mkdocs serve
```

O site abre em `http://127.0.0.1:8000`. Para validar o build exatamente como a CI faz:

```bash
uv run mkdocs build --strict
```

### Material de apoio

O conteúdo de base (Git, GitHub, Python, lógica, `uv`, Docker, MkDocs…) fica na [**Pi lib**](https://pijunior-ufmg.github.io/pi-lib/). Cada módulo indica o que ler em "Material de apoio na Pi lib".

---

### Estrutura do repositório

```text
.
├── .github/                  # Workflows de CI/Pages e template de Pull Request (entregas)
├── docs/                     # Material didático publicado no GitHub Pages (não alterar nas entregas)
│   ├── index.md
│   ├── nivelamento/          # Nivelamento (notebook + instruções)
│   └── implementacao/        # Implementação (guia + preparação + solução inicial)
├── entregas/                 # Exclusivo para as entregas dos trainees via Fork + PR
│   └── .gitkeep
├── interno/                  # Material da equipe (não publicado no site)
│   ├── template-modulo-pi.md # Template para escrever módulos
│   ├── checklist-modulo.md   # Checklist de PR para autores de módulo
│   ├── pendencias.md         # Pendências antes de publicar
│   └── respostas-pesquisa.md # Respostas esperadas (arquivo local, ignorado pelo Git)
├── servidor/                 # Site/API auxiliar (Cloudflare Workers) com os dados fictícios
├── mkdocs.yml                # Configuração do MkDocs
├── pyproject.toml            # Dependências e configuração do projeto (uv)
├── uv.lock                   # Lockfile determinístico do uv
└── README.md
```

> **`interno/` é material da equipe.** Não é publicado pelo MkDocs. Apenas `respostas-pesquisa.md` (gabarito) é ignorado pelo Git e **nunca** deve ser commitado.

## Escrevendo um novo módulo

1. Copie `interno/template-modulo-pi.md` para `docs/implementacao/` (ou uma nova pasta em `docs/`).
2. Preencha o frontmatter e as seções obrigatórias.
3. Adicione o módulo ao `nav` do `mkdocs.yml` e rode `uv run mkdocs build --strict`.
4. Abra o PR de autoria usando `interno/checklist-modulo.md`.
