// ============================================================
// Agenda --- checkpoint 3 (versão final): alterar e remover
// Novidades: no Detalhe, a estrela liga/desliga o favorito
// (PATCH) e o botão Remover apaga o contato (DELETE), com
// confirmação em dois toques. A Lista mostra a estrela.
// ============================================================
import { useState, useCallback } from 'react';
import {
  View, Text, TextInput, Pressable, FlatList, ActivityIndicator, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { listarContatos, criarContato, alterarContato, removerContato } from './api';

const Pilha = createNativeStackNavigator();

// ---------- a mesma regra que o servidor usa (ele confere de novo) ----------
function validar({ nome, email }) {
  const erros = {};
  if (nome.trim().length < 2) {
    erros.nome = 'o nome precisa de ao menos 2 letras';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    erros.email = 'e-mail inválido';
  }
  return erros;
}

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

function Campo({ rotulo, erro, ...props }) {
  return (
    <View style={estilos.campo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput style={[estilos.entrada, erro && estilos.entradaErro]} {...props} />
      {erro && <Text style={estilos.erroCampo}>{erro}</Text>}
    </View>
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

  // roda toda vez que a Lista volta a ficar visível:
  // ao abrir, e ao voltar do Novo ou do Detalhe
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [])
  );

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

// ---------- tela 2: novo contato ----------
function Novo({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cidade, setCidade] = useState('');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function salvar() {
    const encontrados = validar({ nome, email });
    setErros(encontrados);
    setErroGeral(null);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);                          // desliga o botão: nada de POST duplo
    try {
      await criarContato({ nome, email, cidade });
      navigation.goBack();                      // a Lista recarrega ao voltar
    } catch (e) {
      setErros(e.campos || {});                 // 400/409: erro em um campo
      if (!e.campos || Object.keys(e.campos).length === 0) {
        setErroGeral(e.message);                // sem rede, 500...
      }
      setEnviando(false);
    }
  }

  return (
    <View style={estilos.formulario}>
      <Campo rotulo="Nome" value={nome} onChangeText={setNome} erro={erros.nome} />
      <Campo
        rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
        keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
      />
      <Campo rotulo="Cidade (opcional)" value={cidade} onChangeText={setCidade} />
      {erroGeral && <Text style={estilos.erro}>Não foi possível salvar: {erroGeral}</Text>}

      <Pressable
        style={[estilos.botao, enviando && estilos.botaoDesligado]}
        onPress={salvar}
        disabled={enviando}
      >
        {enviando
          ? <ActivityIndicator color="#fff" />
          : <Text style={estilos.textoBotao}>Salvar</Text>}
      </Pressable>
    </View>
  );
}

// ---------- tela 3: o detalhe ----------
function Detalhe({ route, navigation }) {
  // cópia local: começa com o que veio da Lista e é
  // substituída pelo que o servidor devolver
  const [contato, setContato] = useState(route.params.contato);
  const [ocupado, setOcupado] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState(null);

  async function alternarFavorito() {
    setOcupado(true);
    setErro(null);
    try {
      const atualizado = await alterarContato(contato.id, { favorito: !contato.favorito });
      setContato(atualizado);                   // a verdade é o que o servidor diz
    } catch (e) {
      setErro(e.message);
    } finally {
      setOcupado(false);
    }
  }

  async function remover() {
    if (!confirmando) {                         // primeiro toque só pergunta
      setConfirmando(true);
      return;
    }
    setOcupado(true);
    setErro(null);
    try {
      await removerContato(contato.id);
      navigation.goBack();
    } catch (e) {
      setErro(e.message);
      setOcupado(false);
      setConfirmando(false);
    }
  }

  return (
    <View style={estilos.detalhe}>
      <Avatar nome={contato.nome} tamanho={120} />
      <Text style={estilos.nomeGrande}>{contato.nome}</Text>
      <Text style={estilos.info}>{contato.email}</Text>
      {contato.cidade ? <Text style={estilos.info}>{contato.cidade}</Text> : null}

      <Pressable style={estilos.botaoFavorito} onPress={alternarFavorito} disabled={ocupado}>
        <Text style={estilos.textoFavorito}>
          {contato.favorito ? '★ Favorito' : '☆ Marcar como favorito'}
        </Text>
      </Pressable>

      <Pressable
        style={[estilos.botaoRemover, confirmando && estilos.botaoRemoverConfirmar]}
        onPress={remover}
        disabled={ocupado}
      >
        <Text style={[estilos.textoRemover, confirmando && estilos.textoBotao]}>
          {confirmando ? 'Toque de novo para remover' : 'Remover contato'}
        </Text>
      </Pressable>

      {ocupado && <ActivityIndicator style={estilos.espaco} />}
      {erro && <Text style={estilos.erro}>{erro}</Text>}
    </View>
  );
}

// ---------- a pilha ----------
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Pilha.Navigator>
          <Pilha.Screen
            name="Lista"
            component={Lista}
            options={({ navigation }) => ({
              title: 'Contatos',
              headerRight: () => (
                <Pressable onPress={() => navigation.navigate('Novo')}>
                  <Text style={estilos.acaoCabecalho}>+ Novo</Text>
                </Pressable>
              ),
            })}
          />
          <Pilha.Screen name="Novo" component={Novo} options={{ title: 'Novo contato' }} />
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
  botaoDesligado: { opacity: 0.5 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
  acaoCabecalho: { color: '#12263f', fontWeight: 'bold', fontSize: 16, paddingHorizontal: 8 },
  formulario: { flex: 1, padding: 24, gap: 14, backgroundColor: '#fff' },
  campo: { gap: 4 },
  rotulo: { fontSize: 13, fontWeight: 'bold', color: '#43536b' },
  entrada: { borderWidth: 1, borderColor: '#c9d2dd', borderRadius: 10, padding: 12, fontSize: 15 },
  entradaErro: { borderColor: '#e63946' },
  erroCampo: { color: '#e63946', fontSize: 13 },
  detalhe: { flex: 1, alignItems: 'center', padding: 24, backgroundColor: '#fff', gap: 6 },
  nomeGrande: { fontSize: 24, fontWeight: 'bold', color: '#12263f', marginTop: 10 },
  info: { fontSize: 15, color: '#43536b' },
  botaoFavorito: {
    marginTop: 20, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10,
    backgroundColor: '#fff4e6', borderWidth: 1, borderColor: '#f4a261',
  },
  textoFavorito: { color: '#b25e09', fontWeight: 'bold', fontSize: 15 },
  botaoRemover: {
    marginTop: 12, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10,
    borderWidth: 1, borderColor: '#e63946',
  },
  botaoRemoverConfirmar: { backgroundColor: '#e63946' },
  textoRemover: { color: '#e63946', fontWeight: 'bold', fontSize: 15 },
  espaco: { marginTop: 12 },
});
