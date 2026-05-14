import React from "react";
import { FlatList, Text, StyleSheet } from "react-native";
import ItemCard from "./ItemCard";


export default function ListaItens({ lista }) {
  return (
    <FlatList
      data={lista}
      keyExtractor={(item, index) => index.toString()}
      //Criar um Item externo e rederizalo aqui, com borda e mais alguma estilização.
      renderItem={({ item }) => <ItemCard item={item} />}
      ListEmptyComponent={
        <Text style={styles.vazio}>Nenhum item cadastrado.</Text>
      }
    />
  );
}


const styles = StyleSheet.create({
  item: {
    fontSize: 16,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  vazio: {
    marginTop: 10,
    fontSize: 16,
    color: "#777",
  },
});



