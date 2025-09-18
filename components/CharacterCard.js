import React from "react";
import { TouchableOpacity, Text, StyleSheet, View, Animated } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

export default function CharacterCard({ character, onToggleRecruit, onRemove }) {
  return (
    <TouchableOpacity
      style={[styles.cardContainer, character.recruited && styles.cardContainerRecruited]}
      onPress={() => onToggleRecruit(character)}
      activeOpacity={0.85}
    >
      <LinearGradient
        colors={character.recruited ? 
          ['#800080', '#9B59B6', '#8E44AD'] : 
          ['#7A4B8E', '#663399', '#5D2A7D']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, character.recruited && styles.cardRecruited]}
      >
        <View style={styles.cardOverlay}>
          <View style={styles.cardContent}>
            <View style={styles.characterInfo}>
              <View style={styles.nameContainer}>
                <MaterialIcons
                  name={character.recruited ? "star" : "person"}
                  size={16}
                  color={character.recruited ? "#FFD700" : "#D1A6D0"}
                  style={styles.nameIcon}
                />
                <Text style={[styles.characterText, character.recruited && styles.characterRecruitedText]}>
                  {character.name}
                </Text>
              </View>
              <View style={styles.statusContainer}>
                <View style={[styles.statusDot, character.recruited && styles.statusDotActive]} />
                <Text style={[styles.statusText, character.recruited && styles.statusTextActive]}>
                  {character.recruited ? "Recrutado na party" : "Disponível para recrutamento"}
                </Text>
              </View>
            </View>
            
            <View style={styles.actionContainer}>
              <TouchableOpacity 
                style={[styles.statusBadge, character.recruited && styles.statusBadgeActive]}
                onPress={() => onToggleRecruit(character)}
                activeOpacity={0.8}
              >
                <MaterialIcons
                  name={character.recruited ? "star" : "person-add"}
                  size={22}
                  color={character.recruited ? "#4B0082" : "#FFFFFF"}
                />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => onRemove(character)}
                activeOpacity={0.7}
              >
                <MaterialIcons
                  name="delete-forever"
                  size={20}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 16,
    marginHorizontal: 2,
    shadowColor: "#4B0082",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 12,
  },
  cardContainerRecruited: {
    shadowColor: "#FFD700",
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 16,
  },
  card: {
    borderRadius: 20,
    padding: 2,
  },
  cardRecruited: {
    borderRadius: 20,
  },
  cardOverlay: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  characterInfo: {
    flex: 1,
    marginRight: 16,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  nameIcon: {
    marginRight: 8,
  },
  characterText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "700",
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  characterRecruitedText: {
    color: "#FFD700",
    fontSize: 19,
    fontWeight: "800",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#B0B0B0",
    marginRight: 8,
  },
  statusDotActive: {
    backgroundColor: "#00FF7F",
    shadowColor: "#00FF7F",
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  statusText: {
    fontSize: 13,
    color: "#E6E6FA",
    fontStyle: "italic",
    fontWeight: "500",
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  statusTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontStyle: "normal",
  },
  actionContainer: {
    alignItems: "center",
    gap: 12,
  },
  statusBadge: {
    backgroundColor: 'rgba(75, 0, 130, 0.8)',
    padding: 10,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: "#4B0082",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
  },
  statusBadgeActive: {
    backgroundColor: '#FFD700',
    borderColor: '#FFA500',
    shadowColor: "#FFD700",
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 10,
  },
  deleteButton: {
    backgroundColor: '#DC143C',
    padding: 10,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: "#DC143C",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
  },
});
