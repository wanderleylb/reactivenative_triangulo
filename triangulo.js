// Importa o React e o recurso useState
// useState serve para guardar valores que podem mudar durante o uso do aplicativo
import React, { useState } from "react";

// Importa componentes prontos do React Native
import { Text, View, TextInput, Button, StyleSheet } from "react-native";

// Função principal do aplicativo
export default function App() {

  // Variável que guarda o valor do lado 1 digitado pelo usuário
  const [lado1, setLado1] = useState("");

  // Variável que guarda o valor do lado 2 digitado pelo usuário
  const [lado2, setLado2] = useState("");

  // Variável que guarda o valor do lado 3 digitado pelo usuário
  const [lado3, setLado3] = useState("");

  // Variável que guarda o resultado da verificação
  const [resultado, setResultado] = useState("");

  // Função que será executada quando o botão for clicado
  function verificarTriangulo() {

    // Converte os textos digitados em números
    let a = parseFloat(lado1);
    let b = parseFloat(lado2);
    let c = parseFloat(lado3);

    // Verifica se os valores digitados são números válidos
    if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {

      // Primeiro verificamos se os valores podem formar um triângulo
      // Regra: a soma de dois lados deve ser maior que o terceiro
      if (a + b > c && a + c > b && b + c > a) {

        // Agora verificamos o tipo do triângulo

        // Triângulo equilátero: todos os lados iguais
        if (a === b && b === c) {

          setResultado("Triângulo Equilátero (3 lados iguais)");

        }
        // Triângulo isósceles: dois lados iguais
        else if (a === b || a === c || b === c) {

          setResultado("Triângulo Isósceles (2 lados iguais)");

        }
        // Triângulo escaleno: todos os lados diferentes
        else {

          setResultado("Triângulo Escaleno (todos diferentes)");

        }

      } else {

        // Caso os valores não formem um triângulo válido
        setResultado("Os valores não formam um triângulo válido.");

      }

    } else {

      // Caso o usuário digite algo que não seja número
      setResultado("Por favor, digite apenas números.");

    }
  }

  // O que será mostrado na tela do aplicativo
  return (

    <View style={estilos.tela}>

      {/* Título do aplicativo */}
      <Text style={estilos.titulo}>
        Verificador de Triângulos
      </Text>

      {/* Campo para digitar o lado 1 */}
      <TextInput
        style={estilos.campoTexto}
        placeholder="Digite o lado 1"
        keyboardType="numeric"
        value={lado1}
        onChangeText={setLado1}
      />

      {/* Campo para digitar o lado 2 */}
      <TextInput
        style={estilos.campoTexto}
        placeholder="Digite o lado 2"
        keyboardType="numeric"
        value={lado2}
        onChangeText={setLado2}
      />

      {/* Campo para digitar o lado 3 */}
      <TextInput
        style={estilos.campoTexto}
        placeholder="Digite o lado 3"
        keyboardType="numeric"
        value={lado3}
        onChangeText={setLado3}
      />

      {/* Botão que chama a função verificarTriangulo */}
      <Button
        title="Verificar Triângulo"
        onPress={verificarTriangulo}
      />

      {/* Mostra o resultado da verificação */}
      <Text style={estilos.resultado}>
        {resultado}
      </Text>

    </View>
  );
}

// Área de estilos (aparência do aplicativo)
const estilos = StyleSheet.create({

  // Estilo da tela principal
  tela: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    padding: 20,
  },

  // Estilo do título
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },

  // Estilo das caixas de texto
  campoTexto: {
    width: "80%",
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  // Estilo do resultado
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },

});