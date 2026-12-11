---
titulo: "Python para coletar, validar e relatar solicitações"
trilha: "python"
nivel: "iniciante"
tempo_estimado: "3 horas (estimativa inicial; validar após resolução cronometrada pelo autor)"
pre_requisitos: "Lógica básica e familiaridade com terminal; nenhum módulo anterior obrigatório"
autor: "Pendente: equipe de conteúdo Pi Júnior"
revisor: "Pendente: revisão humana da equipe Pi Júnior"
atualizado_em: "09/11/2026"
---

# Python para coletar, validar e relatar solicitações

## Objetivos de aprendizagem

Ao final do módulo, o trainee será capaz de:

- Organizar um pequeno programa Python em módulos e manter suas dependências isoladas e registradas.
- Buscar dados JSON de uma API com `requests` e tratar falhas de rede e de resposta.
- Validar dados com Pydantic, separar registros aceitos e rejeitados com motivos e produzir um relatório Markdown reproduzível.

---

## 1. Mapa do conceito

### O que é

Python é uma linguagem usada para transformar tarefas repetitivas em programas legíveis. Neste módulo, o programa funciona como uma pequena equipe: uma parte busca os dados, outra confere se cada solicitação está preenchida corretamente e uma terceira resume o resultado. Módulos são como gavetas identificadas: cada uma guarda responsabilidades relacionadas para que o trabalho seja mais fácil de entender e manter.

### Por que importa na Pi Júnior

Em projetos de **dashboards**, **web scraping** e **agentes de IA**, dados chegam de fontes diferentes e podem estar incompletos ou malformados. Separar coleta, validação e relatório ajuda a localizar erros e a explicar de onde veio cada resultado.

### Como se conecta com o resto

- **Vem antes:** lógica básica, variáveis, condições, listas, dicionários e funções; familiaridade básica com terminal.
- **Vem depois:** integração com serviços reais, automação de rotinas e construção de dashboards alimentados por dados confiáveis.

### Vocabulário-chave

| Termo | O que significa (em uma linha) |
|-------|--------------------------------|
| Módulo | Arquivo Python que reúne código com uma responsabilidade relacionada. |
| Ambiente virtual | Espaço isolado para as bibliotecas de um projeto (criado pelo `uv` em `.venv`). |
| Dependência | Biblioteca externa de que o programa precisa, registrada em `pyproject.toml` (e travada em `uv.lock`). |
| API | Interface que permite a um programa solicitar dados a outro. |
| JSON | Formato textual comum para representar dados estruturados. |
| Validação | Conferência de tipos, campos e regras antes de usar os dados. |
| Rejeitado | Registro que não passou pelas regras, acompanhado do motivo. |

---

## 2. Mínimo para começar

### O essencial

- **Tipos e estruturas:** texto, números, listas e dicionários representam os campos e conjuntos recebidos.
- **Funções e módulos:** funções nomeadas permitem separar responsabilidades; arquivos distintos ajudam a manter essa separação.
- **Dependências:** o `uv` isola as bibliotecas do projeto num ambiente virtual e registra o que precisa ser instalado em `pyproject.toml`.
- **Requisições HTTP:** `requests` conversa com a API; respostas podem falhar por conexão, status HTTP ou formato inesperado.
- **Modelos e regras:** Pydantic descreve a forma esperada de um registro e fornece erros de validação úteis.
- **Saída legível:** um relatório Markdown pode resumir contagens e apontar os registros que precisam de atenção.

### Preparação do ambiente

Siga o [guia de preparação](index.md): ele cria a pasta do seu módulo com `uv` e instala Requests e Pydantic.
Execute as quatro questões de `preparacao.ipynb` antes de iniciar o desafio integrado. Confira os pacotes:

```bash
uv run python -c "import requests, pydantic; print(requests.__version__, pydantic.VERSION)"
```

### Material de apoio na Pi lib

!!! info "Leia antes de começar"
    [Python: Fundamentos](https://pijunior-ufmg.github.io/pi-lib/fundamentos/python/) (seções 4.5 a 4.7: listas, dicionários, funções e arquivos JSON) e [Ambientes virtuais Python e uv](https://pijunior-ufmg.github.io/pi-lib/tools/python-uv/). O conteúdo de base fica na Pi lib; este módulo só traz o mínimo e o desafio.

### Referências curadas

| Recurso | Tipo | Idioma | Tempo | O que aproveitar |
|---------|------|--------|-------|------------------|
| [uv: Working on projects](https://docs.astral.sh/uv/guides/projects/) | Documentação oficial | en | 10 min | “Creating projects”, “Managing dependencies” e “Running commands”. |
| [Tutorial Python: módulos](https://docs.python.org/3/tutorial/modules.html) | Tutorial oficial | en | 10 min | Introdução e seção 6.1 para entender arquivos importáveis. |
| [Requests: Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/) | Documentação oficial | en | 20 min | “Make a Request”, “JSON Response Content”, “Response Status Codes”, “Timeouts” e “Errors and Exceptions”. |
| [Pydantic: Models](https://pydantic.dev/docs/validation/latest/concepts/models/) | Documentação oficial | en | 20 min | Modelos e conversão de dados; siga a ligação “Strict Mode” para evitar coerções enganosas. |
| [Tutorial Python: Input and Output](https://docs.python.org/3/tutorial/inputoutput.html) | Tutorial prático oficial | en | 15 min | Seção 7.2 “Reading and writing files”, com os exemplos de escrita de texto. |

As referências acima foram consultadas em 09/11/2026. A documentação está em inglês; os nomes das seções ajudam a localizar os tópicos mesmo com leitura seletiva.

### Estou pronto para o desafio?

- [ ] Consigo explicar com minhas palavras o que o mapa do conceito descreve.
- [ ] Meu ambiente está funcionando: consigo identificar a versão do Python e as dependências instaladas.
- [ ] Sei onde consultar a documentação de Python, Requests e Pydantic quando travar.

---

## 3. Desafio aberto

### Contexto

A equipe recebeu solicitações fictícias de projetos por meio da página e da API públicas do exercício. Algumas entradas estão corretas e outras contêm problemas, como tipo inadequado ou valor fora das regras. A equipe precisa de um resumo confiável para decidir o que merece revisão.

### Enunciado

Entregue um programa Python executável pela linha de comando que obtenha as solicitações da API do exercício, identifique quais registros são válidos e quais devem ser rejeitados com uma explicação clara, e gere um arquivo Markdown que ajude a equipe a entender o conjunto recebido. A pessoa que revisar seu trabalho deve conseguir reproduzir o resultado em um ambiente virtual limpo.

### Requisitos e restrições

- Use `requests` para obter os dados brutos da rota `GET /api/solicitacoes`; a resposta geral contém a chave `solicitacoes`.
- Use Pydantic para validar a estrutura e as regras de cada solicitação.
- Considere válidos apenas registros com `id` inteiro positivo, `titulo` não vazio, `area` em `dados`, `web` ou `automacao`, `horas_estimadas` inteiro de 1 a 500 e `status` em `aberta`, `em_analise` ou `concluida`.
- Não aceite coerções enganosas, como texto no lugar de um número. Para cada registro rejeitado, deixe claro o motivo.
- O relatório precisa apresentar os totais recebidos, aceitos e rejeitados, as horas totais dos registros aceitos, a contagem por área e a lista de rejeitados com seus motivos.
- Separe coleta, validação e geração do relatório em responsabilidades compreensíveis e mantenha as dependências registradas no projeto.
- Falhas de rede e resposta geral em formato inesperado devem resultar em erro claro para quem executa o programa.
- Comece pelos arquivos com `TODO` em `solucao/` e organize as responsabilidades de modo compreensível. Use a fonte fictícia fornecida para esta atividade. A API pública fica em https://pi-junior-solicitacoes.guilherme-51e.workers.dev/api/solicitacoes. Para usar uma cópia local da API, consulte o `servidor/README.md` (na raiz do repositório). Trabalhe com os dados fictícios do exercício.
- **Tempo sugerido:** 3 horas, estimativa provisória a revisar após a resolução cronometrada do autor.

### Pistas

Abra uma pista por vez, só quando estiver realmente travado.

??? tip "Pista 1: por onde começar"
    Pense em quais informações cada etapa precisa receber e qual resultado precisa devolver para a próxima etapa.


??? tip "Pista 2: uma ferramenta ou conceito útil"
    Pesquise como modelos Pydantic representam campos obrigatórios, limites e escolhas permitidas, e como Requests sinaliza problemas de HTTP e conexão.


??? tip "Pista 3: um ponto de atenção"
    Uma resposta pode ser JSON válido e ainda assim não ter a estrutura geral esperada; cada registro também pode falhar em mais de uma regra.


### Critérios de pronto

O desafio está concluído quando:

- [ ] Outra pessoa consegue instalar as dependências em um ambiente novo com `uv sync`, usando as instruções do projeto.
- [ ] A execução pela linha de comando obtém os dados da API e gera o relatório com os totais e grupos solicitados.
- [ ] Entradas inválidas aparecem como rejeitadas com motivo compreensível, e falhas de rede ou estrutura geram erro claro.
- [ ] As responsabilidades estão organizadas em módulos e o histórico está em uma branch, com commits seguindo a convenção do time.
- [ ] Uma nota documenta como reproduzir o resultado e as decisões tomadas.

**Para quem terminar cedo:** acrescente uma forma de testar casos extremos sem depender da API em execução e registre como confirmou que a saída permanece correta.

---

## 4. Pergunta de pesquisa

### A pergunta

Quando vale a pena rejeitar um registro inteiro por uma única inconsistência e quando é melhor aceitar parcialmente os campos válidos, e como essa escolha muda a confiança de quem usa o relatório?

### Por que essa pergunta

Em projetos da Pi Júnior, dados incompletos podem afetar decisões de dashboard ou automação. A política de validação precisa equilibrar utilidade dos dados, transparência e risco de interpretar informação incorreta.

### Por onde começar

- Palavras-chave para buscar: validação de dados, qualidade de dados, tolerância a erros

### Como responder

Escreva de 3 a 6 linhas na sua nota (seção 5) contendo:

1. a resposta, com suas palavras;
2. as fontes consultadas (com link);
3. se possível, como você testou a resposta na prática.

---

## 5. Entregável documentado

### O que entregar

1. O resultado do desafio, conforme os critérios de pronto.
2. Uma **nota em Markdown** com o modelo abaixo.

**Onde entregar:** no seu fork deste repositório, em `entregas/<seu-nome>/python/modulo-02/`, por meio de um **Pull Request** para a `main`.

- **Branch:** `feat/python-m02-<seu-nome>`
- **Título do PR e dos commits:** `feat(python-m02): descrição curta`
- **Nome da nota:** `docs/nota-m02.md`

### Estrutura de arquivos

```text
entregas/<seu-nome>/python/modulo-02/
├── docs/nota-m02.md
├── src/                       # coleta.py, validacao.py, relatorio.py, executar.py
├── entregaveis/               # relatório gerado
├── pyproject.toml             # requests e pydantic (criado com uv)
├── uv.lock
└── README.md                  # como reproduzir (uv sync e uv run src/executar.py)
```

### Modelo da nota

````markdown
# Python para coletar, validar e relatar solicitações: nota de [Seu Nome]

## Contexto
O que eu precisava resolver, em 2 ou 3 frases.

## O que eu fiz
As decisões principais, na ordem em que aconteceram.
Inclua trechos de código ou comandos importantes em blocos com a linguagem indicada.

## O que deu errado e como resolvi
Pelo menos um erro, dúvida ou beco sem saída que encontrei, e como saí dele.

## Resposta à pergunta de pesquisa
Minha resposta, com minhas palavras.

**Fontes:**
- [Título da fonte](link)

## Como reproduzir
Passos para outra pessoa conseguir repetir meu resultado.

## Dúvidas que ficaram
O que ainda não está claro para mim.
````

### Diretrizes para a nota

- Escreva em primeira pessoa e com linguagem própria. Resuma as fontes e cite os links.
- Mantenha a nota curta: de 1 a 2 páginas. Clareza vale mais que volume.
- Mostre o processo, inclusive erros e como investigou.
- Use blocos de código com a linguagem indicada (`python`, `bash` ou outra apropriada).
- Nunca inclua chaves de API, senhas ou tokens.
- Revise como se outra pessoa fosse reproduzir o resultado.

### Como a nota é avaliada

| Critério | Em desenvolvimento | Adequado | Excelente |
|----------|--------------------|----------|-----------|
| **Funciona** | O resultado não atende aos critérios de pronto | Atende aos critérios de pronto | Atende e trata casos especiais |
| **Entendimento** | Descreve o que fez | Explica por que fez | Compara alternativas e justifica a escolha |
| **Pesquisa** | Sem fontes ou fontes fracas | Fontes relevantes citadas | Fontes variadas, comparadas e testadas |
| **Documentação** | Difícil de reproduzir | Outra pessoa consegue reproduzir | Clara, organizada e com erros e aprendizados |
| **Autonomia** | Precisou de ajuda antes de registrar tentativas | Pediu ajuda após tentar e registrar o que tentou | Avançou com pesquisa e compartilhou aprendizados úteis |

O feedback do revisor deve apontar o trecho, explicar o motivo da observação e propor um caminho por meio de perguntas ou sugestões. Dúvidas registradas na nota mostram reflexão e não devem reduzir a avaliação. Notas aprovadas só devem ser reutilizadas como material de consulta com autorização de quem as escreveu.

---

Links verificados em: 09/11/2026.
