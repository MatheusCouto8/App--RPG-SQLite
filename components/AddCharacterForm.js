import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function AddCharacterForm({ newCharacter, onChangeText, onAddCharacter }) {
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        placeholder="🎭 Nome do novo personagem..."
        value={newCharacter}
        onChangeText={onChangeText}
        onSubmitEditing={onAddCharacter}
      />
      <TouchableOpacity style={styles.button} onPress={onAddCharacter}>
        <Text style={styles.buttonText}>⚔️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#E69A28", // Dourado D&D
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#F4E4BC", // Pergaminho D&D
    color: "#1A0E0A",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#C5282F", // Vermelho D&D oficial
    padding: 12,
    borderRadius: 8,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    borderWidth: 2,
    borderColor: "#E69A28", // Borda dourada D&D
  },
  buttonText: {
    color: "#E69A28", // Dourado D&D
    fontSize: 18,
    fontWeight: "bold",
  },
});
