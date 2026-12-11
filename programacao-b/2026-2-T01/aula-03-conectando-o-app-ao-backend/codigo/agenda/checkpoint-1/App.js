// ============================================================
// Agenda --- checkpoint 1: a lista vem do NOSSO servidor
// Novidades: o arquivo api.js concentra o acesso à rede; a Lista
// só chama listarContatos(). Sai randomuser.me, sai a paginação,
// sai paraContato (o servidor já responde no formato das telas).
// Sem foto: um avatar com as iniciais.
// ============================================================
import { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Pressable, FlatList, ActivityIndicator, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { listarContatos } from './api';

const Pilha = createNativeStackNavigator();

// ---------- sem foto: um círculo com as iniciais ----------
function Avatar({ nome, tamanho = 48 }) {
  const iniciais = nome.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('');
  return (
    <View style={[estilos.avatar, { width: tamanho, height: tamanho, borderRadius: tamanho / 2 }]}>
      <Text style={[estilos.iniciais, { fontSize: tamanho * 0.38 }]}>{iniciais.toUpperCase()}</Text>
    </View>
  );
}

function LinhaContato({ contato, aoTocar }) {
  return (
    <Pressable style={estilos.linha} onPress={aoTocar}>
      <Avatar nome={contato.nome} />
      <View style={estilos.identidade}>
        <Text style={estilos.nome}>{contato.nome}</Text>
        <Text style={estilos.secundario}>{contato.cidade || contato.email}</Text>
      </View>
      {contato.favorito && <Text style={estilos.estrela}>★</Text>}
      <Text style={estilos.seta}>›</Text>
    </Pressable>
  );
}

// ---------- tela 1: a lista ----------
function Lista({ navigation }) {
  const [busca, setBusca] = useState('');
  const [contatos, setContatos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [atualizando, setAtualizando] = useState(false);

  async function carregar() {
    setErro(null);
    try {
      setContatos(await listarContatos());
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  // [] = rode só depois da PRIMEIRA renderização da tela
  useEffect(() => {
    carregar();
  }, []);

  if (carregando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" />
        <Text style={estilos.vazio}>Buscando contatos...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={estilos.centro}>
        <Text style={estilos.erro}>Não foi possível carregar: {erro}</Text>
        <Pressable style={estilos.botao} onPress={() => { setCarregando(true); carregar(); }}>
          <Text style={estilos.textoBotao}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  const visiveis = contatos.filter((c) =>
    c.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <SafeAreaView style={estilos.tela} edges={['bottom', 'left', 'right']}>
      <TextInput
        style={estilos.busca}
        value={busca}
        onChangeText={setBusca}
        placeholder="buscar pelo nome"
      />
      <FlatList
        data={visiveis}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <LinhaContato
            contato={item}
            aoTocar={() => navigation.navigate('Detalhe', { contato: item })}
          />
        )}
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhum contato por aqui.</Text>}
        refreshing={atualizando}
        onRefresh={() => { setAtualizando(true); carregar(); }}
      />
    </SafeAreaView>
  );
}

// ---------- tela 2: o detalhe ----------
function Detalhe({ route }) {
  const { contato } = route.params;

  return (
    <View style={estilos.detalhe}>
      <Avatar nome={contato.nome} tamanho={120} />
      <Text style={estilos.nomeGrande}>{contato.nome}</Text>
      <Text style={estilos.info}>{contato.email}</Text>
      {contato.cidade ? <Text style={estilos.info}>{contato.cidade}</Text> : null}
    </View>
  );
}

// ---------- a pilha ----------
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Pilha.Navigator>
          <Pilha.Screen name="Lista" component={Lista} options={{ title: 'Contatos' }} />
          <Pilha.Screen
            name="Detalhe"
            component={Detalhe}
            options={({ route }) => ({ title: route.params.contato.nome })}
          />
        </Pilha.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#eef1f6' },
  busca: {
    backgroundColor: '#fff', borderRadius: 10, padding: 12, fontSize: 15,
    borderWidth: 1, borderColor: '#c9d2dd', margin: 16, marginBottom: 8,
  },
  linha: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 16,
  },
  separador: { height: 1, backgroundColor: '#e1e6ee', marginLeft: 76 },
  avatar: { backgroundColor: '#12263f', justifyContent: 'center', alignItems: 'center' },
  iniciais: { color: '#fff', fontWeight: 'bold' },
  identidade: { flex: 1, marginLeft: 12 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#12263f' },
  secundario: { fontSize: 13, color: '#8896a6', marginTop: 2 },
  estrela: { fontSize: 18, color: '#f4a261', marginRight: 8 },
  seta: { fontSize: 28, color: '#c9d2dd' },
  vazio: { textAlign: 'center', color: '#8896a6', marginTop: 32 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  erro: { fontSize: 14, color: '#e63946', textAlign: 'center' },
  botao: {
    backgroundColor: '#12263f', paddingVertical: 14, paddingHorizontal: 20,
    borderRadius: 10, marginTop: 16, alignItems: 'center',
  },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
  detalhe: { flex: 1, alignItems: 'center', padding: 24, backgroundColor: '#fff', gap: 6 },
  nomeGrande: { fontSize: 24, fontWeight: 'bold', color: '#12263f', marginTop: 10 },
  info: { fontSize: 15, color: '#43536b' },
});
