export default {
  async fetch(request) {
    const metodo = request.method;
    if (metodo !== 'GET' && metodo !== 'HEAD') {
      return new Response('Método não permitido', {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    const caminho = new URL(request.url).pathname;
    let corpo;
    let tipo;
    if (caminho === '/') {
      corpo = PAGE_HTML;
      tipo = 'text/html; charset=utf-8';
    } else if (caminho === '/api/solicitacoes' || caminho === '/solicitacoes.json') {
      corpo = DATA_JSON;
      tipo = 'application/json; charset=utf-8';
    } else {
      return new Response('Página não encontrada', { status: 404 });
    }

    return new Response(metodo === 'HEAD' ? null : corpo, {
      headers: { 'Content-Type': tipo },
    });
  },
};
