import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import CampoEntrada from "./src/components/CampoEntrada";
import ListaItens from "./src/components/ListaItens";


export default function App() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);

  useEffect(() => {
    carregarLista();
  }, []);

  async function carregarLista() {
      const listaSalva = await AsyncStorage.getItem("@minha_lista");
      if (listaSalva !== null) {
        setLista(JSON.parse(listaSalva));
      }
  }

  async function salvarLista(novaLista) {
      await AsyncStorage.setItem("@minha_lista", JSON.stringify(novaLista));
  }

  async function adicionarItem() {
    const novaLista = [...lista, texto];

    setLista(novaLista);
    await salvarLista(novaLista);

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