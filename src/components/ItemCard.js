import React from "react";
import { View, Text, StyleSheet } from "react-native";


export default function ItemCard({ item}) {
    return (
        <View style={styles.card}>
         <Text style={styles.texto}>{item}</Text>
         </View>
    );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f5f5f5",
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  texto: {
    fontSize: 16,
    color: "#333",
  },
});
