// ============================================================
// components/EmptyState.tsx – Tampilan saat daftar kosong
// Menggunakan MaterialCommunityIcons (tidak butuh file gambar)
// ============================================================

import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type EmptyStateProps = {
  onAdd: () => void;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  onAdd,
  title = "Belum ada mata kuliah tersimpan",
  subtitle = "Mulai tambahkan mata kuliah Anda",
  buttonLabel = "Tambah Mata Kuliah",
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceVariant }]}>
        <MaterialCommunityIcons
          name="book-open-blank-variant"
          size={64}
          color={theme.colors.primary}
        />
      </View>
      <Text
        variant="headlineSmall"
        style={[styles.title, { color: theme.colors.onSurface }]}
      >
        {title}
      </Text>
      <Text
        variant="bodyMedium"
        style={[styles.subtitle, { color: theme.colors.secondary }]}
      >
        {subtitle}
      </Text>
      <Button
        mode="contained"
        onPress={onAdd}
        style={styles.button}
        icon="plus"
      >
        {buttonLabel}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    borderRadius: 20,
    paddingHorizontal: 8,
  },
});
