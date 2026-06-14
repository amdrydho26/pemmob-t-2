// ============================================================
// screens/CourseDetailScreen.tsx
// Detail mata kuliah + Share, WhatsApp, Email, Maps
// ============================================================

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Alert, Linking, ScrollView, Share, StyleSheet, View } from "react-native";
import { Button, Card, Chip, Divider, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "CourseDetailScreen">;

export function CourseDetailScreen({ route, navigation }: Props) {
  const { course } = route.params;
  const theme = useTheme();
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  // ── Share Mata Kuliah ─────────────────────────────────────
  const handleShare = async () => {
    try {
      await Share.share({
        message:
          `📚 Mata Kuliah: ${course.nama}\n` +
          `🔑 Kode: ${course.kode} | ${course.sks} SKS\n` +
          `👨‍🏫 Dosen: ${course.dosen}\n` +
          (course.catatan ? `📝 Catatan: ${course.catatan}\n` : "") +
          `\nDibagikan dari EduGuide App`,
        title: `Info Mata Kuliah – ${course.nama}`,
      });
    } catch (error) {
      console.warn("Share error:", error);
    }
  };

  // ── WhatsApp ke Dosen ─────────────────────────────────────
  const handleWhatsApp = async () => {
    setLoadingAction("wa");
    const waUrl = "https://wa.me/6281234567890";
    try {
      const supported = await Linking.canOpenURL(waUrl);
      if (supported) {
        await Linking.openURL(waUrl);
      } else {
        Alert.alert(
          "WhatsApp tidak ditemukan",
          "Pastikan WhatsApp terinstall di perangkat Anda."
        );
      }
    } catch {
      Alert.alert("Gagal membuka WhatsApp.");
    } finally {
      setLoadingAction(null);
    }
  };

  // ── Email ke Dosen ────────────────────────────────────────
  const handleEmail = async () => {
    setLoadingAction("email");
    const emailUrl = `mailto:dosen@kampus.ac.id?subject=Pertanyaan%20${encodeURIComponent(course.nama)}&body=Halo%20${encodeURIComponent(course.dosen)},`;
    try {
      const supported = await Linking.canOpenURL(emailUrl);
      if (supported) {
        await Linking.openURL(emailUrl);
      } else {
        Alert.alert(
          "Email gagal dibuka",
          "Periksa aplikasi email di perangkat Anda."
        );
      }
    } catch {
      Alert.alert("Gagal membuka aplikasi email.");
    } finally {
      setLoadingAction(null);
    }
  };

  // ── Google Maps ───────────────────────────────────────────
  const handleMaps = async () => {
    setLoadingAction("maps");
    const mapsUrl =
      "https://maps.google.com/?q=Universitas+Islam+Riau";
    try {
      await Linking.openURL(mapsUrl);
    } catch {
      Alert.alert("Gagal membuka Maps.");
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <Button
          icon="arrow-left"
          mode="text"
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          compact
        >
          Kembali
        </Button>

        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
            {course.nama}
          </Text>
          <View style={styles.chipRow}>
            <Chip icon="identifier" compact style={styles.chip}>
              {course.kode}
            </Chip>
            <Chip icon="school" compact style={styles.chip}>
              {course.sks} SKS
            </Chip>
          </View>
        </View>

        {/* Detail Card */}
        <Card style={[styles.detailCard, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            {/* Dosen */}
            <Text variant="labelLarge" style={{ color: theme.colors.secondary }}>
              Dosen Pengampu
            </Text>
            <Text
              variant="titleMedium"
              style={[styles.value, { color: theme.colors.onSurface }]}
            >
              {course.dosen}
            </Text>

            <Divider style={styles.divider} />

            {/* Deskripsi */}
            {course.deskripsi ? (
              <>
                <Text variant="labelLarge" style={{ color: theme.colors.secondary }}>
                  Deskripsi
                </Text>
                <Text
                  variant="bodyMedium"
                  style={[styles.value, { color: theme.colors.onSurface }]}
                >
                  {course.deskripsi}
                </Text>
                <Divider style={styles.divider} />
              </>
            ) : null}

            {/* Catatan */}
            {course.catatan ? (
              <>
                <Text variant="labelLarge" style={{ color: theme.colors.secondary }}>
                  Catatan
                </Text>
                <Text
                  variant="bodyMedium"
                  style={[styles.value, { color: theme.colors.onSurface }]}
                >
                  {course.catatan}
                </Text>
              </>
            ) : null}
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionArea}>
          <Text
            variant="titleSmall"
            style={[styles.sectionLabel, { color: theme.colors.secondary }]}
          >
            AKSI
          </Text>

          <Button
            mode="contained"
            icon="share-variant"
            onPress={handleShare}
            style={styles.button}
          >
            Bagikan Mata Kuliah
          </Button>

          <Button
            mode="contained-tonal"
            icon="whatsapp"
            onPress={handleWhatsApp}
            style={styles.button}
            loading={loadingAction === "wa"}
            disabled={loadingAction !== null}
          >
            Hubungi via WhatsApp
          </Button>

          <Button
            mode="contained-tonal"
            icon="email"
            onPress={handleEmail}
            style={styles.button}
            loading={loadingAction === "email"}
            disabled={loadingAction !== null}
          >
            Kirim Email Dosen
          </Button>

          <Button
            mode="outlined"
            icon="map-marker"
            onPress={handleMaps}
            style={styles.button}
            loading={loadingAction === "maps"}
            disabled={loadingAction !== null}
          >
            Lihat Lokasi Kampus
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { marginLeft: 8, marginTop: 8, alignSelf: "flex-start" },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  chipRow: { flexDirection: "row", gap: 8, marginTop: 10 },
  chip: { borderRadius: 20 },
  detailCard: {
    marginHorizontal: 20,
    borderRadius: 28,
    elevation: 2,
  },
  value: { marginTop: 6, marginBottom: 4 },
  divider: { marginVertical: 14 },
  actionArea: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 },
  sectionLabel: { marginBottom: 12, letterSpacing: 0.5 },
  button: { borderRadius: 20, marginBottom: 10 },
});
