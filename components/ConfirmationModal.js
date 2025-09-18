import React, { useRef, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window");

export default function ConfirmationModal({
  visible,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  type = "default", // 'success', 'danger', 'default'
}) {
  const scaleAnimation = useRef(new Animated.Value(0)).current;
  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnimation, {
          toValue: 1,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
        Animated.timing(fadeAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Animação contínua do ícone
      Animated.loop(
        Animated.sequence([
          Animated.timing(iconPulse, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(iconPulse, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      scaleAnimation.setValue(0);
      fadeAnimation.setValue(0);
      iconPulse.setValue(1);
    }
  }, [visible]);
  const getIconName = () => {
    switch (type) {
      case "success":
        return "check-circle";
      case "danger":
        return "warning";
      default:
        return "help";
    }
  };

  const getThemeColors = () => {
    switch (type) {
      case "success":
        return {
          iconColor: "#7A4B8E", // Roxo Médio (Interatividade)
          confirmBg: "#7A4B8E",
        };
      case "danger":
        return {
          iconColor: "#9B1B30", // Magenta Escuro (Aventura, Energia)
          confirmBg: "#9B1B30",
        };
      default:
        return {
          iconColor: "#D1A6D0", // Lavanda Claro (Destaque, Textos)
          confirmBg: "#800080", // Roxo Púrpura (Elementos de Poder)
        };
    }
  };

  const colors = getThemeColors();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[styles.overlay, { opacity: fadeAnimation }]}>
        <Animated.View style={[
          styles.modalContainer,
          {
            transform: [{ scale: scaleAnimation }],
          }
        ]}>
          <LinearGradient
            colors={['#2D1B69', '#4B0082', '#663399']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalGradient}
          >
            <View style={styles.decorativeBorder} />
            
            <Animated.View style={[
              styles.iconContainer,
              { transform: [{ scale: iconPulse }] }
            ]}>
              <View style={styles.iconBackground}>
                <MaterialIcons
                  name={getIconName()}
                  size={52}
                  color={colors.iconColor}
                />
              </View>
            </Animated.View>
            
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#B0B0B0', '#909090', '#707070']}
                  style={styles.buttonGradient}
                >
                  <Text style={styles.cancelText}>{cancelText}</Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={onConfirm}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={type === 'danger' ? 
                    ['#DC143C', '#B22222', '#8B0000'] :
                    ['#800080', '#9932CC', '#8B008B']
                  }
                  style={styles.buttonGradient}
                >
                  <Text style={styles.confirmText}>{confirmText}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContainer: {
    width: width * 0.88,
    maxWidth: 420,
    borderRadius: 28,
    shadowColor: "#4B0082",
    shadowOffset: {
      width: 0,
      height: 15,
    },
    shadowOpacity: 0.8,
    shadowRadius: 25,
    elevation: 25,
  },
  modalGradient: {
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
    borderWidth: 3,
    borderColor: 'rgba(255, 215, 0, 0.4)',
  },
  decorativeBorder: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    bottom: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconContainer: {
    marginBottom: 20,
  },
  iconBackground: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 35,
    padding: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 0.5,
  },
  message: {
    fontSize: 16,
    color: "#E6E6FA",
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 24,
    fontWeight: "500",
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 16,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: "#666666",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
  },
  confirmButton: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255, 215, 0, 0.5)',
    shadowColor: "#800080",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 10,
  },
  buttonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  confirmText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
