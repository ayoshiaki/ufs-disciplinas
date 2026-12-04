// ============================================================
// 02 --- FlatList com os mesmos 1000 contatos
// Só desenha o que está perto da parte visível da tela.
// Toque no painel antes e depois de rolar até o fim: o número
// fica pequeno, porque as linhas que saem de vista são descartadas.
// ============================================================
import { useState, useEffect } from 'react';
import { FlatList, View, Text, Pressable, StyleSheet } from 'react-native';

const CONTATOS = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i + 1),
  nome: `Contato ${i + 1}`,
}));

// quantas Linhas existem AGORA na memória (só para a demonstração)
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

      <FlatList
        data={CONTATOS}                              // o vetor inteiro
        keyExtractor={(c) => c.id}                   // a chave de cada item
        renderItem={({ item }) => <Linha nome={item.nome} />}  // como desenhar UM item
      />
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
