// ============================================================
// 01 --- Painel HTTP
// Quatro botões, quatro requisições para a API da agenda.
// A tela mostra o que foi ENVIADO e o que VOLTOU: método,
// caminho, corpo, código de status e o JSON da resposta.
// ============================================================
import { useState } from 'react';
import { View, Text, Pressable, ScrollView, Platform, StyleSheet } from 'react-native';

// troque pelo endereço do seu codespace (porta 3000) e pelo nome da sua dupla
const SERVIDOR = 'https://COLE-O-ENDERECO-3000.app.github.dev';
const DUPLA = 'dupla-00';
const CONTATOS = `/duplas/${DUPLA}/contatos`;

const PEDIDOS = [
  { rotulo: 'Listar', metodo: 'GET', caminho: CONTATOS },
  {
    rotulo: 'Criar Ada', metodo: 'POST', caminho: CONTATOS,
    corpo: { nome: 'Ada Lovelace', email: 'ada@exemplo.com', cidade: 'Londres' },
  },
  { rotulo: 'Criar inválido', metodo: 'POST', caminho: CONTATOS, corpo: { nome: 'A', email: 'x' } },
  { rotulo: 'Rota errada', metodo: 'GET', caminho: `/duplas/${DUPLA}/contato` },
];

export default function App() {
  const [enviado, setEnviado] = useState(null);
  const [recebido, setRecebido] = useState(null);

  async function enviar(pedido) {
    setEnviado(pedido);
    setRecebido({ status: '...', corpo: 'esperando o servidor' });
    // pula a página de aviso do ngrok gratuito no navegador (Snack Web)
    const opcoes = { method: pedido.metodo, headers: { 'ngrok-skip-browser-warning': '1' } };
    if (pedido.corpo) {
      opcoes.headers['Content-Type'] = 'application/json'; // "o corpo é JSON"
      opcoes.body = JSON.stringify(pedido.corpo);          // objeto -> texto
    }
    try {
      const resposta = await fetch(SERVIDOR + pedido.caminho, opcoes);
      const texto = await resposta.text();                  // pode vir vazio (204)
      setRecebido({
        status: `${resposta.status} ${resposta.ok ? '(ok)' : '(erro)'}`,
        corpo: texto ? JSON.stringify(JSON.parse(texto), null, 2) : '(sem corpo)',
      });
    } catch (e) {
      // só cai aqui quando NÃO houve resposta: sem rede, endereço errado...
      setRecebido({ status: 'sem resposta', corpo: e.message });
    }
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Painel HTTP</Text>
      <View style={estilos.botoes}>
        {PEDIDOS.map((p) => (
          <Pressable key={p.rotulo} style={estilos.botao} onPress={() => enviar(p)}>
            <Text style={estilos.metodo}>{p.metodo}</Text>
            <Text style={estilos.rotulo}>{p.rotulo}</Text>
          </Pressable>
        ))}
      </View>

      {enviado && (
        <View style={estilos.caixa}>
          <Text style={estilos.legenda}>REQUISIÇÃO</Text>
          <Text style={estilos.codigo}>{enviado.metodo} {enviado.caminho}</Text>
          {enviado.corpo && (
            <Text style={estilos.codigo}>{JSON.stringify(enviado.corpo)}</Text>
          )}
        </View>
      )}

      {recebido && (
        <View style={[estilos.caixa, estilos.flex]}>
          <Text style={estilos.legenda}>RESPOSTA --- {recebido.status}</Text>
          <ScrollView>
            <Text style={estilos.codigo}>{recebido.corpo}</Text>
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: '#eef1f6', gap: 12 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#12263f' },
  botoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  botao: { backgroundColor: '#12263f', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12 },
  metodo: { color: '#ffd166', fontWeight: 'bold', fontSize: 12 },
  rotulo: { color: '#fff', fontWeight: 'bold' },
  caixa: { backgroundColor: '#fff', borderRadius: 10, padding: 12, gap: 4 },
  flex: { flex: 1 },
  legenda: { fontSize: 12, fontWeight: 'bold', color: '#8896a6' },
  codigo: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 12, color: '#12263f' },
});
