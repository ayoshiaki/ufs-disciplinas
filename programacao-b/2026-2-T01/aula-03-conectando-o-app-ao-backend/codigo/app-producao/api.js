// ============================================================
// api.js --- tudo o que a agenda sabe sobre o servidor
// As telas nunca chamam fetch: chamam as funções deste arquivo.
// Trocar de servidor (ou de dupla) é mudar as duas linhas abaixo.
// ============================================================
const SERVIDOR = process.env.EXPO_PUBLIC_API_URL;   // vem do eas.json no build
const DUPLA = 'dupla-00';

const CONTATOS = `${SERVIDOR}/duplas/${DUPLA}/contatos`;

// Uma requisição HTTP qualquer. Devolve o JSON da resposta
// ou lança um Error com .status e .campos (erros por campo).
async function requisitar(url, metodo = 'GET', corpo) {
  // o ngrok gratuito troca a resposta por uma página de aviso quando a
  // requisição vem de um navegador (Snack Web); este header pula o aviso
  const opcoes = { method: metodo, headers: { 'ngrok-skip-browser-warning': '1' } };
  if (corpo !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = JSON.stringify(corpo);
  }

  const resposta = await fetch(url, opcoes);      // sem rede: lança aqui
  if (resposta.status === 204) {
    return null;                                  // 204: deu certo, sem corpo
  }
  // se o corpo não for JSON (ex.: página de erro do GitHub ou de um túnel), segue com {}
  const json = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {                             // 400, 404, 409, 500...
    const erro = new Error(json.erro || `HTTP ${resposta.status}`);
    erro.status = resposta.status;
    erro.campos = json.campos || {};
    throw erro;
  }
  return json;
}

export function listarContatos() {
  return requisitar(CONTATOS);
}

export function criarContato(dados) {
  return requisitar(CONTATOS, 'POST', dados);
}

export function alterarContato(id, mudancas) {
  return requisitar(`${CONTATOS}/${id}`, 'PATCH', mudancas);
}

export function removerContato(id) {
  return requisitar(`${CONTATOS}/${id}`, 'DELETE');
}
