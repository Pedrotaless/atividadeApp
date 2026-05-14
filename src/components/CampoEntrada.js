import React from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function CampoEntrada({ texto, setTexto, adicionarItem }) {
  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Digite algo"
        value={texto}
        onChangeText={setTexto}
      />

      <Button title="Adicionar" onPress={adicionarItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
});