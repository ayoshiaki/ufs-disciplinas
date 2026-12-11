// ============================================================
// 02 --- Formulário com validação (sem rede ainda)
// Três campos controlados, um objeto de erros por campo
// e a regra: só envia quando não há erro nenhum.
// ============================================================
import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

// devolve { campo: 'mensagem' } só para os campos com problema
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

function Campo({ rotulo, erro, ...props }) {
  return (
    <View style={estilos.campo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput style={[estilos.entrada, erro && estilos.entradaErro]} {...props} />
      {erro && <Text style={estilos.erro}>{erro}</Text>}
    </View>
  );
}

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cidade, setCidade] = useState('');
  const [erros, setErros] = useState({});
  const [pronto, setPronto] = useState(null);

  function salvar() {
    const encontrados = validar({ nome, email });
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) {
      setPronto(null);
      return;                       // tem erro: não sai daqui
    }
    // na agenda, é aqui que entra o POST para o servidor
    setPronto({ nome, email, cidade });
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Novo contato</Text>
      <Campo rotulo="Nome" value={nome} onChangeText={setNome} erro={erros.nome} />
      <Campo
        rotulo="E-mail" value={email} onChangeText={setEmail} erro={erros.email}
        keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
      />
      <Campo rotulo="Cidade (opcional)" value={cidade} onChangeText={setCidade} />

      <Pressable style={estilos.botao} onPress={salvar}>
        <Text style={estilos.textoBotao}>Salvar</Text>
      </Pressable>

      {pronto && (
        <Text style={estilos.pronto}>Pronto para enviar: {JSON.stringify(pronto)}</Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 24, paddingTop: 56, backgroundColor: '#fff', gap: 14 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#12263f' },
  campo: { gap: 4 },
  rotulo: { fontSize: 13, fontWeight: 'bold', color: '#43536b' },
  entrada: {
    borderWidth: 1, borderColor: '#c9d2dd', borderRadius: 10, padding: 12, fontSize: 15,
  },
  entradaErro: { borderColor: '#e63946' },
  erro: { color: '#e63946', fontSize: 13 },
  botao: { backgroundColor: '#12263f', padding: 14, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  pronto: { color: '#2a9d8f', fontSize: 13 },
});
