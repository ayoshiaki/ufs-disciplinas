// ============================================================
// 03 --- Áreas seguras
// Troque SafeAreaView por View (linha marcada) e veja o título
// ir para baixo do relógio e da câmera do celular.
// ============================================================
import { Text, View, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    // o Provider mede os recortes da tela (entalhe, barra de status, barra de gestos)
    <SafeAreaProvider>
      {/* troque SafeAreaView por View para ver o problema */}
      <SafeAreaView style={estilos.tela}>
        <Text style={estilos.titulo}>Contatos</Text>
        <View style={estilos.conteudo}>
          <Text>O conteúdo começa abaixo da barra de status.</Text>
        </View>
        <Text style={estilos.rodape}>E termina acima da barra de gestos.</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#12263f' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#fff', padding: 16 },
  conteudo: { flex: 1, backgroundColor: '#eef1f6', padding: 16 },
  rodape: { color: '#fff', textAlign: 'center', padding: 8 },
});
