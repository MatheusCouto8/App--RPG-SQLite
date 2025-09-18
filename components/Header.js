import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <LinearGradient
        colors={['rgba(128, 0, 128, 0.8)', 'rgba(75, 0, 130, 0.6)', 'rgba(138, 43, 226, 0.4)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerBackground}
      >
        <View style={styles.titleContainer}>
          <View style={styles.iconContainer}>
            <MaterialIcons name="auto-awesome" size={36} color="#FFD700" />
          </View>
          <Text style={styles.title}>Mystical Party</Text>
          <View style={styles.iconContainer}>
            <MaterialIcons name="castle" size={36} color="#FFD700" />
          </View>
        </View>
        <View style={styles.subtitleContainer}>
          <MaterialIcons name="info" size={16} color="#D1A6D0" />
          <Text style={styles.subtitle}>
            ✨ Recrute heróis tocando nos cards • ⭐ Geralmente party ativa • 🗑️ Delete permanentemente
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    marginBottom: 24,
    shadowColor: "#800080",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 12,
  },
  headerBackground: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.3)',
    alignItems: "center",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  iconContainer: {
    shadowColor: "#FFD700",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FFFFFF",
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    letterSpacing: 1,
  },
  subtitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#E6E6FA",
    fontWeight: "500",
    fontStyle: "italic",
    paddingHorizontal: 16,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    flex: 1,
  },
});
