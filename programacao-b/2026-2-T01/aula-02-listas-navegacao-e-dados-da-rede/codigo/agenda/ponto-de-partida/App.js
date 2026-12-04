// ============================================================
// Agenda --- ponto de partida (uma solução do exercício de casa)
// Componente Cartao com props, quatro contatos com map, curtidas
// independentes em cada cartão e um filtro por nome.
// O problema que motiva a aula: a tela não rola.
// ============================================================
import { useState } from 'react';
import { View, Text, Image, TextInput, Pressable, StyleSheet } from 'react-native';

const CONTATOS = [
  {
    id: '1', nome: 'Ada Lovelace', usuario: '@ada',
    foto: 'https://picsum.photos/id/1027/200/200',
    cidade: 'Londres', email: 'ada@exemplo.com',
    habilidades: ['Algoritmos', 'Matemática'],
  },
  {
    id: '2', nome: 'Alan Turing', usuario: '@alan',
    foto: 'https://picsum.photos/id/1005/200/200',
    cidade: 'Manchester', email: 'alan@exemplo.com',
    habilidades: ['Computabilidade', 'Criptografia'],
  },
  {
    id: '3', nome: 'Grace Hopper', usuario: '@grace',
    foto: 'https://picsum.photos/id/1011/200/200',
    cidade: 'Nova York', email: 'grace@exemplo.com',
    habilidades: ['Compiladores', 'COBOL'],
  },
  {
    id: '4', nome: 'Katherine Johnson', usuario: '@katherine',
    foto: 'https://picsum.photos/id/1012/200/200',
    cidade: 'Hampton', email: 'katherine@exemplo.com',
    habilidades: ['Trajetórias', 'Cálculo numérico'],
  },
];

// o estado das curtidas mora DENTRO do Cartao: cada cartão tem o seu
function Cartao({ nome, usuario, foto, habilidades }) {
  const [curtidas, setCurtidas] = useState(0);

  return (
    <View style={estilos.cartao}>
      <View style={estilos.cabecalho}>
        <Image style={estilos.foto} source={{ uri: foto }} />
        <View style={estilos.identidade}>
          <Text style={estilos.nome}>{nome}</Text>
          <Text style={estilos.usuario}>{usuario}</Text>
        </View>
      </View>

      <View style={estilos.etiquetas}>
        {habilidades.map((h) => (
          <View key={h} style={estilos.etiqueta}>
            <Text style={estilos.textoEtiqueta}>{h}</Text>
          </View>
        ))}
      </View>

      <Pressable style={estilos.botaoCurtir} onPress={() => setCurtidas((n) => n + 1)}>
        <Text style={estilos.textoCurtir}>
          {curtidas === 1 ? '1 curtida' : `${curtidas} curtidas`}
        </Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  const [busca, setBusca] = useState('');

  // valor derivado: a lista filtrada não é estado
  const visiveis = CONTATOS.filter((c) =>
    c.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <View style={estilos.tela}>
      <TextInput
        style={estilos.busca}
        value={busca}
        onChangeText={setBusca}
        placeholder="buscar pelo nome"
      />

      {visiveis.map((c) => (
        <Cartao
          key={c.id}
          nome={c.nome}
          usuario={c.usuario}
          foto={c.foto}
          habilidades={c.habilidades}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, paddingTop: 48, paddingHorizontal: 16, backgroundColor: '#eef1f6' },
  busca: {
    backgroundColor: '#fff', borderRadius: 10, padding: 12, fontSize: 15,
    borderWidth: 1, borderColor: '#c9d2dd', marginBottom: 12,
  },
  cartao: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  cabecalho: { flexDirection: 'row', alignItems: 'center' },
  foto: { width: 64, height: 64, borderRadius: 32 },
  identidade: { marginLeft: 12 },
  nome: { fontSize: 18, fontWeight: 'bold', color: '#12263f' },
  usuario: { fontSize: 13, color: '#8896a6', marginTop: 2 },
  etiquetas: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  etiqueta: { backgroundColor: '#e7edf6', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  textoEtiqueta: { fontSize: 12, color: '#2c4a73', fontWeight: '600' },
  botaoCurtir: {
    marginTop: 14, paddingVertical: 10, borderRadius: 10,
    backgroundColor: '#e63946', alignItems: 'center',
  },
  textoCurtir: { color: '#fff', fontWeight: 'bold' },
});
