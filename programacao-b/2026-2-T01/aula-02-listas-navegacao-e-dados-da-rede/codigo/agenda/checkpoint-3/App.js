// ============================================================
// Agenda --- checkpoint 3: os contatos vêm da rede
// Novidades: fetch + async/await dentro de useEffect, conversão
// do formato da API para o nosso (paraContato) e os três
// estados da tela: carregando, erro e pronto.
// ============================================================
import { useState, useEffect } from 'react';
import {
  View, Text, Image, TextInput, Pressable, FlatList, ActivityIndicator, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// seed fixa: a turma inteira recebe as mesmas 30 pessoas
const ENDERECO = 'https://randomuser.me/api/?results=30&nat=br&seed=comp0511'
  + '&inc=login,name,picture,location,email';

// converte UM usuário da API para o formato que as telas já usam
function paraContato(u) {
  return {
    id: u.login.uuid,
    nome: `${u.name.first} ${u.name.last}`,
    usuario: '@' + u.login.username,
    foto: u.picture.large,
    cidade: `${u.location.city} (${u.location.state})`,
    email: u.email,
  };
}

const Pilha = createNativeStackNavigator();

// ---------- a linha da lista: só o resumo, e tocável ----------
function LinhaContato({ contato, aoTocar }) {
  return (
    <Pressable style={estilos.linha} onPress={aoTocar}>
      <Image style={estilos.fotoPequena} source={{ uri: contato.foto }} />
      <View style={estilos.identidade}>
        <Text style={estilos.nome}>{contato.nome}</Text>
        <Text style={estilos.usuario}>{contato.usuario}</Text>
      </View>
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

  // [] = rode só depois da PRIMEIRA renderização da tela
  useEffect(() => {
    async function carregar() {
      try {
        const resposta = await fetch(ENDERECO);
        if (!resposta.ok) {
          throw new Error(`HTTP ${resposta.status}`);
        }
        const json = await resposta.json();
        setContatos(json.results.map(paraContato));
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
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
      </View>
    );
  }

  const visiveis = contatos.filter((c) =>
    c.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    // o cabeçalho da pilha já cuida do topo; a borda de baixo ainda é nossa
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
        ListEmptyComponent={
          <Text style={estilos.vazio}>Ninguém com "{busca}" no nome.</Text>
        }
      />
    </SafeAreaView>
  );
}

// ---------- tela 2: o detalhe ----------
function Detalhe({ route }) {
  const { contato } = route.params;
  const [curtidas, setCurtidas] = useState(0);   // nasce e morre com a tela

  return (
    <View style={estilos.detalhe}>
      <Image style={estilos.fotoGrande} source={{ uri: contato.foto }} />
      <Text style={estilos.nomeGrande}>{contato.nome}</Text>
      <Text style={estilos.usuario}>{contato.usuario}</Text>
      <Text style={estilos.info}>{contato.cidade}</Text>
      <Text style={estilos.info}>{contato.email}</Text>

      <Pressable style={estilos.botaoCurtir} onPress={() => setCurtidas((n) => n + 1)}>
        <Text style={estilos.textoCurtir}>
          {curtidas === 1 ? '1 curtida' : `${curtidas} curtidas`}
        </Text>
      </Pressable>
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
  fotoPequena: { width: 48, height: 48, borderRadius: 24 },
  identidade: { flex: 1, marginLeft: 12 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#12263f' },
  usuario: { fontSize: 13, color: '#8896a6', marginTop: 2 },
  seta: { fontSize: 28, color: '#c9d2dd' },
  vazio: { textAlign: 'center', color: '#8896a6', marginTop: 32 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  erro: { fontSize: 16, color: '#e63946', textAlign: 'center' },
  detalhe: { flex: 1, alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  fotoGrande: { width: 140, height: 140, borderRadius: 70, marginBottom: 16 },
  nomeGrande: { fontSize: 24, fontWeight: 'bold', color: '#12263f' },
  info: { fontSize: 15, color: '#43536b', marginTop: 8 },
  botaoCurtir: {
    marginTop: 24, paddingVertical: 12, paddingHorizontal: 32, borderRadius: 10,
    backgroundColor: '#e63946',
  },
  textoCurtir: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
