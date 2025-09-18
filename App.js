// App.js - Party RPG com AsyncStorage
import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

// Importar componentes
import Header from "./components/Header";
import AddCharacterForm from "./components/AddCharacterForm";
import CharacterCard from "./components/CharacterCard";
import ConfirmationModal from "./components/ConfirmationModal";
import CharacterFilter, { FILTERS } from "./components/CharacterFilter";

// Habilitar LayoutAnimation no Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function App() {
  // Estados - variáveis que mudam
  const [characters, setCharacters] = useState([]);
  const [newCharacter, setNewCharacter] = useState("");
  const [nextId, setNextId] = useState(1);
  const [currentFilter, setCurrentFilter] = useState(FILTERS.ALL);
  
  // Estados do modal
  const [modalConfig, setModalConfig] = useState({
    visible: false,
    type: "default",
    title: "",
    message: "",
    onConfirm: () => {},
  });

  // Carregar dados quando app iniciar
  useEffect(() => {
    async function initializeData() {
      try {
        await loadCharacters();
      } catch (error) {
        console.error("Erro ao inicializar dados:", error);
        showToast("error", "Erro", "Falha ao carregar personagens");
      }
    }

    initializeData();
  }, []);

  // Função para mostrar toast
  const showToast = (type, text1, text2) => {
    Toast.show({
      type,
      text1,
      text2,
      visibilityTime: 3000,
      autoHide: true,
      position: "top",
      topOffset: 60,
    });
  };

  // Função para aplicar animação
  const applyLayoutAnimation = () => {
    LayoutAnimation.configureNext({
      duration: 300,
      create: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
      },
      delete: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
    });
  };

  // Filtrar personagens
  const getFilteredCharacters = () => {
    switch (currentFilter) {
      case FILTERS.RECRUITED:
        return characters.filter(char => char.recruited === 1);
      case FILTERS.AVAILABLE:
        return characters.filter(char => char.recruited === 0);
      default:
        return characters;
    }
  };

  // Fechar modal
  const closeModal = () => {
    setModalConfig(prev => ({ ...prev, visible: false }));
  };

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
  function handleAddCharacter() {
    if (newCharacter.trim() === "") {
      showToast("error", "Campo vazio", "Digite o nome do personagem");
      return;
    }

    // Verificar se já existe
    const exists = characters.some(char => 
      char.name.toLowerCase().trim() === newCharacter.toLowerCase().trim()
    );
    
    if (exists) {
      showToast("error", "Personagem já existe", "Este nome já está em uso");
      return;
    }

    setModalConfig({
      visible: true,
      type: "success",
      title: "Adicionar Personagem",
      message: `Confirma a adição de "${newCharacter}" à sua party?`,
      onConfirm: confirmAddCharacter,
    });
  }

  async function confirmAddCharacter() {
    try {
      applyLayoutAnimation();
      
      const newChar = {
        id: nextId,
        name: newCharacter.trim(),
        recruited: 0
      };
      
      const updatedCharacters = [newChar, ...characters];
      setCharacters(updatedCharacters);
      setNextId(nextId + 1);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
      await AsyncStorage.setItem("nextId", (nextId + 1).toString());
      
      setNewCharacter(""); // Limpar campo
      closeModal();
      
      showToast("success", "Personagem adicionado!", `${newChar.name} foi adicionado à party`);
    } catch (error) {
      console.error("Erro ao adicionar personagem:", error);
      showToast("error", "Erro", "Falha ao adicionar personagem");
    }
  }

  // Recrutar/dispensar personagem
  async function toggleRecruit(character) {
    try {
      applyLayoutAnimation();
      
      const newStatus = character.recruited ? 0 : 1;
      const updatedCharacters = characters.map(char =>
        char.id === character.id ? { ...char, recruited: newStatus } : char
      );
      
      setCharacters(updatedCharacters);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
      
      const actionText = newStatus ? "recrutado" : "dispensado";
      const toastType = newStatus ? "success" : "info";
      
      showToast(toastType, `${character.name} ${actionText}!`, 
        newStatus ? "Agora faz parte da party" : "Removido da party ativa"
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      showToast("error", "Erro", "Falha ao alterar status do personagem");
    }
  }

  // Remover personagem da party
  function removeCharacter(character) {
    setModalConfig({
      visible: true,
      type: "danger",
      title: "Remover Personagem",
      message: `Tem certeza que deseja remover "${character.name}" permanentemente? Esta ação não pode ser desfeita.`,
      onConfirm: () => confirmRemoveCharacter(character),
    });
  }

  async function confirmRemoveCharacter(character) {
    try {
      applyLayoutAnimation();
      
      const updatedCharacters = characters.filter(char => char.id !== character.id);
      setCharacters(updatedCharacters);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem("characters", JSON.stringify(updatedCharacters));
      
      closeModal();
      showToast("info", "Personagem removido", `${character.name} foi removido da party`);
    } catch (error) {
      console.error("Erro ao remover personagem:", error);
      showToast("error", "Erro", "Falha ao remover personagem");
    }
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
      <StatusBar style="light" />
      
      {/* Header com título e subtítulo */}
      <Header />

      {/* Formulário para adicionar novo personagem */}
      <AddCharacterForm
        newCharacter={newCharacter}
        onChangeText={setNewCharacter}
        onAddCharacter={handleAddCharacter}
      />

      {/* Filtro de personagens */}
      <CharacterFilter
        currentFilter={currentFilter}
        onFilterChange={setCurrentFilter}
      />

      {/* Lista de personagens */}
      <FlatList
        data={getFilteredCharacters()}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCharacter}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Modal de confirmação */}
      <ConfirmationModal
        visible={modalConfig.visible}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        onClose={closeModal}
        onConfirm={modalConfig.onConfirm}
      />

      {/* Toast messages */}
      <Toast />
    </SafeAreaView>
  );
}

// Estilos principais do App
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4B0082", // Roxo Escuro (Base, Mistério)
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  list: {
    flex: 1,
  },
});
