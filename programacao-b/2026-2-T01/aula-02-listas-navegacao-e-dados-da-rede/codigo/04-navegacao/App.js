// ============================================================
// 04 --- Navegação em pilha com duas telas
// Inicio empilha Detalhe e entrega um parâmetro; o botão de
// voltar do cabeçalho (ou o gesto) desempilha.
// ============================================================
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Pilha = createNativeStackNavigator();

// toda tela registrada na pilha recebe { navigation, route } por props
function Inicio({ navigation }) {
  return (
    <View style={estilos.tela}>
      <Pressable
        style={estilos.botao}
        onPress={() => navigation.navigate('Detalhe', { nome: 'Ada Lovelace' })}
      >
        <Text style={estilos.textoBotao}>Abrir o detalhe da Ada</Text>
      </Pressable>
      <Pressable
        style={estilos.botao}
        onPress={() => navigation.navigate('Detalhe', { nome: 'Alan Turing' })}
      >
        <Text style={estilos.textoBotao}>Abrir o detalhe do Alan</Text>
      </Pressable>
    </View>
  );
}

function Detalhe({ route, navigation }) {
  const { nome } = route.params;   // o que a tela anterior mandou
  return (
    <View style={estilos.tela}>
      <Text style={estilos.nome}>{nome}</Text>
      <Pressable style={estilos.botao} onPress={() => navigation.goBack()}>
        <Text style={estilos.textoBotao}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Pilha.Navigator>
        <Pilha.Screen name="Inicio" component={Inicio} options={{ title: 'Início' }} />
        <Pilha.Screen name="Detalhe" component={Detalhe} />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  nome: { fontSize: 26, fontWeight: 'bold', color: '#12263f' },
  botao: { backgroundColor: '#12263f', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
