import { mkdir, readFile, writeFile } from 'node:fs/promises';

const raiz = new URL('../', import.meta.url);
await mkdir(new URL('dist/server/', raiz), { recursive: true });
const [pagina, dados, worker] = await Promise.all([
  readFile(new URL('page.html', raiz), 'utf8'),
  readFile(new URL('solicitacoes.json', raiz), 'utf8'),
  readFile(new URL('worker/index.js', raiz), 'utf8'),
]);
JSON.parse(dados);
const constantes = `const PAGE_HTML = ${JSON.stringify(pagina)};\nconst DATA_JSON = ${JSON.stringify(dados)};\n`;
await writeFile(new URL('dist/server/index.js', raiz), constantes + worker);
console.log('Página e API preparadas para publicação.');
