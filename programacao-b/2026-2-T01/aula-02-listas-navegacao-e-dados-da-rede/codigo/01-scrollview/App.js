// ============================================================
// 01 --- ScrollView com 1000 contatos
// Rola, mas cria TODAS as linhas de uma vez, antes de mostrar a tela.
// Compare com 02-flatlist: o código é quase o mesmo.
// ============================================================
import { useState, useEffect } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

// 1000 contatos gerados: { id: '1', nome: 'Contato 1' }, ...
const CONTATOS = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i + 1),
  nome: `Contato ${i + 1}`,
}));

// quantas Linhas existem AGORA na memória (só para a demonstração;
// o useEffect que faz a conta é assunto do bloco de dados da rede)
let montadas = 0;

function Linha({ nome }) {
  useEffect(() => {
    montadas += 1;                       // a linha nasceu
    return () => { montadas -= 1; };     // a linha foi descartada
  }, []);

  return (
    <View style={estilos.linha}>
      <Text style={estilos.nome}>{nome}</Text>
    </View>
  );
}

export default function App() {
  const [total, setTotal] = useState(0);

  return (
    <View style={estilos.tela}>
      <Pressable style={estilos.painel} onPress={() => setTotal(montadas)}>
        <Text style={estilos.textoPainel}>
          Linhas na memória: {total} (toque para atualizar)
        </Text>
      </Pressable>

      <ScrollView>
        {CONTATOS.map((c) => (
          <Linha key={c.id} nome={c.nome} />
        ))}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, paddingTop: 48, backgroundColor: '#eef1f6' },
  painel: { backgroundColor: '#12263f', padding: 14 },
  textoPainel: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  linha: {
    backgroundColor: '#fff', padding: 16,
    borderBottomWidth: 1, borderBottomColor: '#e1e6ee',
  },
  nome: { fontSize: 16, color: '#12263f' },
});
