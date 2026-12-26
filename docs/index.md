# Trainee Python

Bem-vindo ao trainee de **Python** da diretoria de Projetos da Pi Júnior. A trilha tem duas partes: um
**nivelamento** (exercícios de fundamentos em um notebook) e uma **implementação** (um programa que coleta,
valida e relata solicitações de uma API).

## Como cada parte funciona

1. **Nivelamento:** notebook com questões de variáveis, condições, laços, coleções, funções, JSON e exceções.
2. **Implementação:** um guia de projeto (mapa do conceito, mínimo, desafio aberto, pergunta de pesquisa e
   entregável documentado), um notebook de preparação e arquivos iniciais para você completar.

## Como entregar

Cada parte rende um **entregável que você mesmo cria** — **não há arquivo pronto para baixar**. Você tem
autonomia para produzir e organizar o conteúdo, documentando o raciocínio e não apenas o resultado.

A entrega vai para a sua pasta em `entregas/`, no seu fork do repositório. A trilha tem dois módulos:
`modulo-01` (nivelamento) e `modulo-02` (implementação).

```text
entregas/<seu-nome>/python/modulo-0X/
├── docs/nota-m0X.md          # nota (opcional no módulo 01)
├── src/                      # notebook ou código
├── entregaveis/              # relatório gerado, prints
├── pyproject.toml            # dependências com uv (módulo 02)
└── README.md                 # como reproduzir
```

- **Branch:** `feat/python-m0X-<seu-nome>`; **commits e título do PR:** `feat(python-m0X): descrição curta`.
- **Nunca edite** os arquivos de `docs/` e nunca crie `.git` dentro da sua entrega.
- O passo a passo de fork e Pull Request, o modelo da nota e como é o retorno estão em [como entregar](https://pijunior-ufmg.github.io/pi-lib/tools/como-entregar/), na Pi lib.

## Material de apoio na Pi lib

[Python: Fundamentos](https://pijunior-ufmg.github.io/pi-lib/fundamentos/python/), [Lógica de Programação](https://pijunior-ufmg.github.io/pi-lib/fundamentos/logica-programacao/), [Notebooks Jupyter, do Colab ao VS Code](https://pijunior-ufmg.github.io/pi-lib/tools/jupyter-notebook/) e [Ambientes virtuais Python e uv](https://pijunior-ufmg.github.io/pi-lib/tools/python-uv/).

## Por onde começar

- [Nivelamento de Python](nivelamento/index.md)
- [Implementação do projeto](implementacao/index.md)
