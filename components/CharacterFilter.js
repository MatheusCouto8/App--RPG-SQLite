import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const FILTERS = {
  ALL: "all",
  RECRUITED: "recruited", 
  AVAILABLE: "available",
};

export default function CharacterFilter({ currentFilter, onFilterChange }) {
  const filterOptions = [
    {
      key: FILTERS.ALL,
      label: "Todos",
      icon: "group",
      count: null,
    },
    {
      key: FILTERS.RECRUITED,
      label: "Recrutados",
      icon: "star",
      count: null,
    },
    {
      key: FILTERS.AVAILABLE,
      label: "Disponíveis",
      icon: "person-add",
      count: null,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filtrar personagens:</Text>
      <View style={styles.filterContainer}>
        {filterOptions.map((option) => {
          const isActive = currentFilter === option.key;
          return (
            <TouchableOpacity
              key={option.key}
              style={[styles.filterButton, isActive && styles.filterButtonActive]}
              onPress={() => onFilterChange(option.key)}
              activeOpacity={0.8}
            >
              <MaterialIcons
                name={option.icon}
                size={20}
                color={isActive ? "#4B0082" : "#C0C0C0"}
              />
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.filterTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export { FILTERS };

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  title: {
    fontSize: 14,
    color: "#9B1B30", // Magenta Escuro (Aventura, Energia)
    fontWeight: "600",
    marginBottom: 8,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
  },
  filterButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#7A4B8E", // Roxo Médio (Interatividade)
    borderWidth: 1,
    borderColor: "#B0B0B0", // Cinza Claro (Neutro, Suavidade)
    gap: 6,
  },
  filterButtonActive: {
    backgroundColor: "#D1A6D0", // Lavanda Claro (Destaque, Textos)
    borderColor: "#D1A6D0",
  },
  filterText: {
    fontSize: 13,
    color: "#C0C0C0", // Prata (Elegância, Detalhes)
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#4B0082", // Roxo Escuro (Base, Mistério)
    fontWeight: "bold",
  },
});
