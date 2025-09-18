import React, { useRef, useEffect } from "react";
import { TouchableOpacity, Text, StyleSheet, View, Animated } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

export default function CharacterCard({ character, onToggleRecruit, onRemove }) {
  const glowAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(1)).current;
  const pulseAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (character.recruited) {
      // Animação de glow contínua para personagens recrutados
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnimation, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnimation, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: false,
          }),
        ])
      ).start();

      // Pulso sutil para o dot de status
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimation, {
            toValue: 1.2,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      glowAnimation.setValue(0);
      pulseAnimation.setValue(1);
    }
  }, [character.recruited]);

  const handlePressIn = () => {
    Animated.spring(scaleAnimation, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnimation, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[
      styles.cardContainer, 
      character.recruited && styles.cardContainerRecruited,
      { 
        transform: [{ scale: scaleAnimation }],
        shadowOpacity: character.recruited ? 
          glowAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [0.6, 1],
          }) : 0.4
      }
    ]}>
      <TouchableOpacity
        onPress={() => onToggleRecruit(character)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.95}
        style={styles.touchableCard}
      >
        <LinearGradient
          colors={character.recruited ? 
            ['#8A2BE2', '#9400D3', '#8B008B', '#4B0082'] : 
            ['#483D8B', '#663399', '#5D2A7D', '#2F1B69']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, character.recruited && styles.cardRecruited]}
        >
          <View style={styles.cardBorder}>
            <View style={styles.cardOverlay}>
              <View style={styles.decorativeCorner} />
              <View style={[styles.decorativeCorner, styles.decorativeCornerBottomRight]} />
              
              <View style={styles.cardContent}>
                <View style={styles.characterInfo}>
                  <View style={styles.nameContainer}>
                    <View style={styles.iconWrapper}>
                      <MaterialIcons
                        name={character.recruited ? "auto-awesome" : "person"}
                        size={18}
                        color={character.recruited ? "#FFD700" : "#E6E6FA"}
                        style={styles.nameIcon}
                      />
                    </View>
                    <Text style={[styles.characterText, character.recruited && styles.characterRecruitedText]}>
                      {character.name}
                    </Text>
                    {character.recruited && (
                      <View style={styles.crownContainer}>
                        <MaterialIcons name="stars" size={16} color="#FFD700" />
                      </View>
                    )}
                  </View>
                  
                  <View style={styles.statusContainer}>
                    <Animated.View style={[
                      styles.statusDot, 
                      character.recruited && styles.statusDotActive,
                      character.recruited && {
                        transform: [{ scale: pulseAnimation }]
                      }
                    ]} />
                    <Text style={[styles.statusText, character.recruited && styles.statusTextActive]}>
                      {character.recruited ? "⭐ Herói Ativo na Party" : "💎 Aguardando Recrutamento"}
                    </Text>
                  </View>
                  
                  {character.recruited && (
                    <View style={styles.powerLevel}>
                      <Text style={styles.powerText}>🔥 Elite Status</Text>
                    </View>
                  )}
                </View>
                
                <View style={styles.actionContainer}>
                  <TouchableOpacity 
                    style={[styles.statusBadge, character.recruited && styles.statusBadgeActive]}
                    onPress={() => onToggleRecruit(character)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={character.recruited ? 
                        ['#FFD700', '#FFA500', '#FF8C00'] :
                        ['#4B0082', '#663399', '#483D8B']
                      }
                      style={styles.badgeGradient}
                    >
                      <MaterialIcons
                        name={character.recruited ? "star" : "person-add"}
                        size={24}
                        color={character.recruited ? "#8B008B" : "#FFFFFF"}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => onRemove(character)}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={['#DC143C', '#B22222', '#8B0000']}
                      style={styles.badgeGradient}
                    >
                      <MaterialIcons
                        name="delete-forever"
                        size={22}
                        color="#FFFFFF"
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 20,
    marginHorizontal: 4,
    shadowColor: "#4B0082",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 15,
  },
  cardContainerRecruited: {
    shadowColor: "#FFD700",
    shadowRadius: 16,
    elevation: 20,
  },
  touchableCard: {
    borderRadius: 24,
  },
  card: {
    borderRadius: 24,
    padding: 3,
  },
  cardRecruited: {
    borderRadius: 24,
  },
  cardBorder: {
    borderRadius: 21,
    padding: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardOverlay: {
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 19,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeCorner: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.6)',
    borderTopLeftRadius: 8,
  },
  decorativeCornerBottomRight: {
    top: 'auto',
    left: 'auto',
    bottom: 8,
    right: 8,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderTopLeftRadius: 0,
    borderBottomRightRadius: 8,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  characterInfo: {
    flex: 1,
    marginRight: 18,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  iconWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 4,
    marginRight: 10,
  },
  nameIcon: {
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  characterText: {
    fontSize: 19,
    color: "#FFFFFF",
    fontWeight: "800",
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
    flex: 1,
  },
  characterRecruitedText: {
    color: "#FFD700",
    fontSize: 21,
    fontWeight: "900",
    textShadowColor: 'rgba(139, 0, 139, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  crownContainer: {
    marginLeft: 8,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderRadius: 10,
    padding: 2,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#B0B0B0",
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  statusDotActive: {
    backgroundColor: "#00FF7F",
    shadowColor: "#00FF7F",
    shadowOpacity: 1,
    shadowRadius: 6,
    borderColor: "#32CD32",
  },
  statusText: {
    fontSize: 14,
    color: "#E6E6FA",
    fontStyle: "italic",
    fontWeight: "600",
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    flex: 1,
  },
  statusTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontStyle: "normal",
    textShadowColor: 'rgba(255, 215, 0, 0.5)',
  },
  powerLevel: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.4)',
    alignSelf: 'flex-start',
  },
  powerText: {
    fontSize: 12,
    color: "#FFD700",
    fontWeight: "700",
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  actionContainer: {
    alignItems: "center",
    gap: 14,
  },
  statusBadge: {
    borderRadius: 28,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: "#4B0082",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 10,
  },
  statusBadgeActive: {
    borderColor: 'rgba(255, 165, 0, 0.8)',
    shadowColor: "#FFD700",
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 15,
  },
  deleteButton: {
    borderRadius: 28,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: "#DC143C",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 12,
  },
  badgeGradient: {
    padding: 12,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 50,
    minHeight: 50,
  },
});
