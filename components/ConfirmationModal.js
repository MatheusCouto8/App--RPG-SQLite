import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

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
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.iconContainer}>
            <MaterialIcons
              name={getIconName()}
              size={48}
              color={colors.iconColor}
            />
          </View>
          
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelText}>{cancelText}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.confirmButton, { backgroundColor: colors.confirmBg }]}
              onPress={onConfirm}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(16, 16, 16, 0.8)", // Preto com transparência
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContainer: {
    backgroundColor: "#7A4B8E", // Roxo Médio (Interatividade)
    borderRadius: 20,
    padding: 24,
    width: width * 0.85,
    maxWidth: 400,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D1A6D0", // Lavanda Claro (Destaque, Textos)
    shadowColor: "#4B0082", // Roxo Escuro (Base, Mistério)
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#D1A6D0", // Lavanda Claro (Destaque, Textos)
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: "#C0C0C0", // Prata (Elegância, Detalhes)
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#B0B0B0", // Cinza Claro (Neutro, Suavidade)
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#4B0082", // Roxo Escuro (Base, Mistério)
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D4AF37", // Dourado (Riqueza, Magia)
  },
  cancelText: {
    color: "#F5F5DC", // Bege Claro (Interatividade, Legibilidade)
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  confirmText: {
    color: "#D4AF37", // Dourado (Riqueza, Magia)
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
