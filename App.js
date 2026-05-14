import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";


import CampoEntrada from "./src/components/CampoEntrada";
import ListaItens from "./src/components/ListaItens";

export default function App() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);

  function adicionarItem() {
    if (texto.trim() === "") {
      return;
    }

    setLista([...lista, texto]);
    setTexto("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha lista</Text>

      <CampoEntrada
        texto={texto}
        setTexto={setTexto}
        adicionarItem={adicionarItem}
      />

      <Text style={styles.subtitulo}>Itens cadastrados:</Text>

      <ListaItens lista={lista} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },
});
