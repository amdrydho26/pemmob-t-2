// ============================================================
// screens/SettingsScreen.tsx
// Pengaturan aplikasi: Dark Mode, Notifikasi, Reset Data
// Auto-save (tidak perlu tombol simpan terpisah)
// ============================================================

import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Divider, Snackbar, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { SettingItem } from "../components/SettingItem";
import { useAppContext } from "../contexts/AppContext";

export function SettingsScreen() {
  const theme = useTheme();
  const { settings, setSettings, resetAll } = useAppContext();
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");

  // ── Toggle helpers (auto-save) ────────────────────────────
  const toggleDarkMode = (value: boolean) => {
    setSettings({ ...settings, darkMode: value });
    showSnack(value ? "Dark mode aktif" : "Light mode aktif");
  };

  const toggleNotifications = (value: boolean) => {
    setSettings({ ...settings, notifications: value });
    showSnack(value ? "Notifikasi diaktifkan" : "Notifikasi dinonaktifkan");
  };

  const showSnack = (msg: string) => {
    setSnackMsg(msg);
    setSnackVisible(true);
  };

  // ── Reset semua data ──────────────────────────────────────
  const handleReset = () => {
    Alert.alert(
      "Reset Semua Data",
      "Semua data mata kuliah dan profil akan dihapus permanen. Lanjutkan?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetAll();
            showSnack("Semua data telah direset");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
            Pengaturan
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.secondary, marginTop: 4 }}
          >
            Preferensi disimpan otomatis
          </Text>
        </View>

        {/* Tampilan */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Card.Content style={styles.cardContent}>
            <Text
              variant="labelLarge"
              style={[styles.sectionLabel, { color: theme.colors.primary }]}
            >
              TAMPILAN
            </Text>
            <SettingItem
              label="Dark Mode"
              subtitle="Ubah tampilan ke mode gelap"
              value={settings.darkMode}
              onValueChange={toggleDarkMode}
            />
          </Card.Content>
        </Card>

        {/* Notifikasi */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Card.Content style={styles.cardContent}>
            <Text
              variant="labelLarge"
              style={[styles.sectionLabel, { color: theme.colors.primary }]}
            >
              NOTIFIKASI
            </Text>
            <SettingItem
              label="Notifikasi"
              subtitle="Aktifkan pengingat jadwal kuliah"
              value={settings.notifications}
              onValueChange={toggleNotifications}
            />
          </Card.Content>
        </Card>

        {/* Data & Privasi */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Card.Content style={styles.cardContent}>
            <Text
              variant="labelLarge"
              style={[styles.sectionLabel, { color: theme.colors.primary }]}
            >
              DATA & PRIVASI
            </Text>

            <Divider style={{ marginBottom: 12 }} />

            <Text
              variant="bodySmall"
              style={{ color: theme.colors.secondary, marginBottom: 16 }}
            >
              Data Anda tersimpan secara lokal di perangkat menggunakan AsyncStorage
              (persisten) dan MMKV (cache cepat). Tidak ada data yang dikirim ke server.
            </Text>

            <Button
              mode="outlined"
              icon="delete-sweep"
              onPress={handleReset}
              buttonColor={theme.colors.error + "1A"}
              textColor={theme.colors.error}
              style={styles.resetBtn}
            >
              Reset Semua Data
            </Button>
          </Card.Content>
        </Card>

        {/* Versi */}
        <Text
          variant="bodySmall"
          style={[styles.version, { color: theme.colors.secondary }]}
        >
          EduGuide v1.0.0 • Data Storage Edition
        </Text>
      </ScrollView>

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2000}
        style={{ backgroundColor: theme.colors.primary }}
      >
        {snackMsg}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 28, paddingBottom: 40 },
  header: { marginBottom: 20 },
  card: {
    borderRadius: 24,
    marginBottom: 16,
    elevation: 1,
  },
  cardContent: { paddingVertical: 8 },
  sectionLabel: {
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  resetBtn: { borderRadius: 20, borderColor: "transparent" },
  version: { textAlign: "center", marginTop: 8 },
});
