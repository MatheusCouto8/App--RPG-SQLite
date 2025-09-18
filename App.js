// App.js - Party RPG com AsyncStorage
import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Importar componentes
import Header from "./components/Header";
import AddCharacterForm from "./components/AddCharacterForm";
import CharacterCard from "./components/CharacterCard";

export default function App() {
  // Estados - variáveis que mudam
  const [characters, setCharacters] = useState([]);
  const [newCharacter, setNewCharacter] = useState("");
  const [nextId, setNextId] = useState(1);

  // Carregar dados quando app iniciar
  useEffect(() => {
    async function initializeData() {
      try {
        await loadCharacters();
      } catch (error) {
        console.error("Erro ao inicializar dados:", error);
      }
    }

    initializeData();
  }, []);

  // Carregar personagens do AsyncStorage
  async function loadCharacters() {
    try {
      const storedCharacters = await AsyncStorage.getItem("characters");
      const storedNextId = await AsyncStorage.getItem("nextId");
      
      if (storedCharacters) {
        setCharacters(JSON.parse(storedCharacters));
      } else {
        // Inserir personagens iniciais se não existirem
        const initialCharacters = [
          { id: 1, name: "🧙‍♂️ Gandalf o Mago", recruited: 0 },
          { id: 2, name: "⚔️ Aragorn o Guerreiro", recruited: 1 },
          { id: 3, name: "🏹 Legolas o Arqueiro", recruited: 0 }
        ];
        setCharacters(initialCharacters);
        await AsyncStorage.setItem("characters", JSON.stringify(initialCharacters));
        await AsyncStorage.setItem("nextId", "4");
        setNextId(4);
      }
      
      if (storedNextId) {
        setNextId(parseInt(storedNextId));
      }
    } catch (error) {
      console.error("Erro ao carregar personagens:", error);
    }
  }

  // Adicionar novo personagem à party
  async function addCharacter() {
    if (newCharacter === "") return; // Se estiver vazio, não adicionar
    
    try {
      const newChar = {
        id: nextId,
        name: newCharacter,
        recruited: 0
      };
      
      const updatedCharacters = [newChar, ...characters];
      setCharacters(updatedCharacters);
      setNextId(nextId + 1);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
      await AsyncStorage.setItem("nextId", (nextId + 1).toString());
      
      console.log("Personagem salvo!");
      setNewCharacter(""); // Limpar campo
    } catch (error) {
      console.error("Erro ao adicionar personagem:", error);
    }
  }

  // Recrutar/dispensar personagem
  async function toggleRecruit(character) {
    const newStatus = character.recruited ? 0 : 1;
    
    try {
      const updatedCharacters = characters.map(char =>
        char.id === character.id ? { ...char, recruited: newStatus } : char
      );
      
      setCharacters(updatedCharacters);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
      
      console.log("Status atualizado!");
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  }

  // Remover personagem da party
  function removeCharacter(character) {
    Alert.alert("Remover Personagem", `Remover "${character.name}" da party?`, [
      { text: "Não" },
      { 
        text: "Sim", 
        onPress: async () => {
          try {
            const updatedCharacters = characters.filter(char => char.id !== character.id);
            setCharacters(updatedCharacters);
            
            // Salvar no AsyncStorage
            await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
            
            console.log("Personagem removido!");
          } catch (error) {
            console.error("Erro ao remover personagem:", error);
          }
        }
      }
    ]);
  }

  // Como mostrar cada personagem
  function renderCharacter({ item }) {
    return (
      <CharacterCard
        character={item}
        onToggleRecruit={toggleRecruit}
        onRemove={removeCharacter}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header com título e subtítulo */}
      <Header />

      {/* Formulário para adicionar novo personagem */}
      <AddCharacterForm
        newCharacter={newCharacter}
        onChangeText={setNewCharacter}
        onAddCharacter={addCharacter}
      />

      {/* Lista de personagens */}
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCharacter}
        style={styles.list}
      />
    </SafeAreaView>
  );
}

// Estilos principais do App
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A0E0A", // Vermelho D&D muito escuro
    paddingTop: 50, // Espaço para status bar
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  list: {
    flex: 1,
  },
});
