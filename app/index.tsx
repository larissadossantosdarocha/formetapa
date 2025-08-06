import { useState } from "react";
import { Text, View, StyleSheet, Button } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0ffff"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
    color: "#990000"
  },
  text: {
    fontSize: 16,
    color: "#333"
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    margin: 10,
    borderRadius: 5,
    fontSize: 16,
  }
});

export default function Index() {
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [resultado, setResultado] = useState("");

  function classificarIdade() {

    if (nascimento.length === 10) {
      const anoNascimento = parseInt(nascimento.substring(6, 10)); 
      const anoAtual = new Date().getFullYear(); 
      const idade = anoAtual - anoNascimento; 

      let classificacao = "";
      if (idade <= 12) {
        classificacao = "Criança";
      } else if (idade >= 13 && idade <= 17) {
        classificacao = "Jovem";
      } else if (idade >= 18 && idade <= 59) {
        classificacao = "Adulto";
      } else {
        classificacao = "Idoso";
      }

      setResultado(`${nome} você é ${classificacao}.`);
    } else {
      setResultado("Por favor, insira uma data de nascimento válida.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Classificar Idade</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite a data de nascimento (dd/mm/aaaa)"
        value={nascimento}
        onChangeText={setNascimento}
      />
      <Button
        title="Classificar Idade"
        color={'#990000'}
        onPress={classificarIdade}
      />
      <Text style={styles.text}>Resultado: {resultado}</Text>
    </View>
  );
}
