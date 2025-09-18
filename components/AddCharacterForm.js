import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

export default function AddCharacterForm({ newCharacter, onChangeText, onAddCharacter }) {
  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <View style={styles.inputContainer}>
          <MaterialIcons name="person-add" size={20} color="#D1A6D0" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="� Digite o nome do novo herói..."
            placeholderTextColor="#B0B0B0"
            value={newCharacter}
            onChangeText={onChangeText}
            onSubmitEditing={onAddCharacter}
          />
        </View>
        <TouchableOpacity style={styles.buttonContainer} onPress={onAddCharacter} activeOpacity={0.8}>
          <LinearGradient
            colors={['#800080', '#9B59B6', '#8E44AD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.button}
          >
            <MaterialIcons name="add-circle" size={28} color="#FFD700" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#D1A6D0",
    paddingHorizontal: 16,
    paddingVertical: 4,
    shadowColor: "#800080",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: "#4B0082",
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 12,
  },
  buttonContainer: {
    shadowColor: "#FFD700",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 10,
  },
  button: {
    padding: 16,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 60,
    minHeight: 60,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.5)',
  },
});
