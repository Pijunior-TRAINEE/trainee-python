# Site da atividade Python — Pi Júnior

Esta parte contém o código da página, a API e a configuração Cloudflare.

- [Abrir o site](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/).
- [Abrir a API](https://pi-junior-solicitacoes.guilherme-51e.workers.dev/api/solicitacoes).

O site está publicado na conta Cloudflare da Pi Júnior, no plano Workers Free.
Os visitantes acessam a página e a API sem login. A hospedagem é independente
de uma assinatura do ChatGPT.

## Arquivos

| Arquivo | Finalidade |
|---|---|
| `page.html` | Interface, estilos e exibição dos registros |
| `solicitacoes.json` | Quatro registros fictícios do exercício |
| `worker/index.js` | Atendimento da página e das rotas da API |
| `scripts/build.mjs` | Geração do arquivo para publicação |
| `scripts/validate-artifact.mjs` | Conferência do arquivo gerado |
| `wrangler.jsonc` | Nome do Worker e configuração da conta Cloudflare |
| `package.json` e `package-lock.json` | Comandos e dependências das ferramentas |

## Preparar e conferir

Com Node.js instalado, abra o terminal nesta pasta e execute

```text
npm ci
npm run build
npm run validate
npm run dev
```

O último comando mostra o endereço da prévia local. Encerre com Ctrl+C.
Os comandos são iguais em Windows, macOS e Linux.

## Atualizar a publicação

No painel Cloudflare, abra Workers & Pages, selecione
`pi-junior-solicitacoes` e entre em Edit code. Substitua o código pelo arquivo
gerado `dist/server/index.js` e clique em Deploy.

Também é possível usar a linha de comando nesta pasta

```text
npx wrangler login
npm run deploy
```

O responsável precisa de acesso à conta definida em `wrangler.jsonc`.
Mantenha o plano Workers Free. As condições consultadas em 15/11/2026 incluem
100.000 requisições por dia e 10 ms de CPU por execução.
[Condições oficiais](https://developers.cloudflare.com/workers/platform/pricing/).

Preserve as inconsistências intencionais do JSON, pois elas fazem parte do
desafio que o aluno deverá implementar.
