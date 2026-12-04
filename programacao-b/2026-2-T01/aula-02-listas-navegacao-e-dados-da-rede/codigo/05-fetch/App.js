// ============================================================
// 05 --- Dados vindos da rede
// Uma pessoa sorteada por https://randomuser.me, com os três
// estados que toda tela que busca dados precisa ter:
// carregando, erro e pronto.
// ============================================================
import { useState, useEffect } from 'react';
import { View, Text, Image, Pressable, ActivityIndicator, StyleSheet } from 'react-native';

const ENDERECO = 'https://randomuser.me/api/?nat=br';

export default function App() {
  const [pessoa, setPessoa] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function buscar() {
    setCarregando(true);
    setErro(null);
    try {
      const resposta = await fetch(ENDERECO);       // espera a resposta HTTP
      if (!resposta.ok) {
        throw new Error(`HTTP ${resposta.status}`);
      }
      const json = await resposta.json();       // espera o corpo virar objeto
      setPessoa(json.results[0]);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  // roda UMA vez, depois que a tela aparece pela primeira vez
  useEffect(() => {
    buscar();
  }, []);

  if (carregando) {
    return (
      <View style={estilos.tela}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={estilos.tela}>
        <Text style={estilos.erro}>Não foi possível carregar: {erro}</Text>
        <Pressable style={estilos.botao} onPress={buscar}>
          <Text style={estilos.textoBotao}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      <Image style={estilos.foto} source={{ uri: pessoa.picture.large }} />
      <Text style={estilos.nome}>{pessoa.name.first} {pessoa.name.last}</Text>
      <Text style={estilos.info}>{pessoa.location.city} · {pessoa.email}</Text>
      <Pressable style={estilos.botao} onPress={buscar}>
        <Text style={estilos.textoBotao}>Sortear outra pessoa</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 10 },
  foto: { width: 120, height: 120, borderRadius: 60 },
  nome: { fontSize: 24, fontWeight: 'bold', color: '#12263f' },
  info: { fontSize: 14, color: '#5b6b7f', textAlign: 'center' },
  erro: { fontSize: 16, color: '#e63946', textAlign: 'center' },
  botao: { backgroundColor: '#12263f', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, marginTop: 8 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
