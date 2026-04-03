import React, { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

type OverlayProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  position?: "bottom" | "center";
  dismissOnBackdropPress?: boolean;
  contentStyle?: ViewStyle;
  backdropOpacity?: number;
};

const OverlayV2: React.FC<OverlayProps> = ({
  visible,
  onClose,
  children,
  position = "bottom",
  dismissOnBackdropPress = true,
  contentStyle,
  backdropOpacity = 0.4,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <Pressable
          style={[styles.backdrop, { backgroundColor: `rgba(0,0,0,${backdropOpacity})` }]}
          onPress={dismissOnBackdropPress ? onClose : undefined}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={[
            styles.container,
            position === "bottom" ? styles.bottom : styles.center,
          ]}
        >
          <View style={[styles.content, contentStyle]}>{children}</View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default OverlayV2;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    width: "100%",
  },
  bottom: {
    justifyContent: "flex-end",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  content: {
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    alignSelf: "stretch",
  },
});