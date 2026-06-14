// ============================================================
// screens/HomeScreen.tsx
// Dashboard utama – data dari AppContext (profil, courses)
// Quick Menu: Courses, WhatsApp, Maps, Email
// ============================================================

import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { Alert, Linking, ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { AcademicCard } from "../components/AcademicCard";
import { MenuCard } from "../components/MenuCard";
import { useAppContext } from "../contexts/AppContext";

const quickMenu = [
  { label: "Mata Kuliah", icon: "book-plus", action: "courses" },
  { label: "Hubungi Dosen", icon: "phone", action: "call" },
  { label: "Lokasi Kampus", icon: "map-marker", action: "maps" },
  { label: "Kirim Email", icon: "email", action: "email" },
] as const;

export function HomeScreen({ navigation }: any) {
  const theme = useTheme();
  const { profile, courses, reload } = useAppContext();

  // Reload data setiap kali layar difokus
  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  const displayName = profile?.nama ?? "Mahasiswa";
  const displayNim = profile?.nim ?? "-";
  const displaySemester = profile?.semester ?? "-";
  const displayProgram = profile?.program ?? "Teknik Informatika";

  const handleAction = async (action: typeof quickMenu[number]["action"]) => {
    try {
      switch (action) {
        case "courses":
          navigation.navigate("CoursesScreen");
          return;
        case "call":
          await Linking.openURL("https://wa.me/6281234567890");
          return;
        case "maps":
          await Linking.openURL("https://maps.google.com/?q=Universitas+Islam+Riau");
          return;
        case "email":
          await Linking.openURL("mailto:dosen@kampus.ac.id");
          return;
      }
    } catch {
      Alert.alert("Aksi gagal", "Tidak dapat melakukan tindakan saat ini.");
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Greeting */}
        <Text variant="headlineMedium" style={[styles.heading, { color: theme.colors.onSurface }]}>
          Selamat datang, {displayName} 👋
        </Text>

        {/* Ringkasan Akademik */}
        <Card style={[styles.summaryCard, { backgroundColor: theme.colors.surface }]}>
          <Card.Content>
            <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
              Ringkasan Akademik
            </Text>
            <View style={styles.statsRow}>
              <AcademicCard title="NIM" value={displayNim} />
              <AcademicCard title="Semester" value={displaySemester} />
            </View>
            <View style={styles.statsRow}>
              <AcademicCard title="Program Studi" value={displayProgram} />
              <AcademicCard title="Mata Kuliah" value={String(courses.length)} />
            </View>
          </Card.Content>
        </Card>

        {/* Quick Menu */}
        <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          Quick Menu
        </Text>
        <View style={styles.quickMenuRow}>
          {quickMenu.map((item) => (
            <View key={item.label} style={styles.quickMenuItem}>
              <MenuCard
                icon={item.icon}
                label={item.label}
                onPress={() => handleAction(item.action)}
              />
            </View>
          ))}
        </View>

        {/* Mata Kuliah Tersimpan */}
        <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          Mata Kuliah Tersimpan
        </Text>

        {courses.length === 0 ? (
          <Card style={[styles.emptyCard, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Card.Content>
              <Text variant="bodyMedium" style={{ color: theme.colors.secondary }}>
                Belum ada mata kuliah. Tambahkan dari tab Mata Kuliah.
              </Text>
            </Card.Content>
          </Card>
        ) : (
          courses.slice(0, 3).map((course) => (
            <Card
              key={course.id}
              style={[styles.courseCard, { backgroundColor: theme.colors.surface }]}
              onPress={() => navigation.navigate("CourseDetailScreen", { course })}
            >
              <Card.Content>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  {course.nama}
                </Text>
                <Text
                  variant="bodySmall"
                  style={[styles.courseMeta, { color: theme.colors.secondary }]}
                >
                  {course.kode} • {course.sks} SKS • {course.dosen}
                </Text>
              </Card.Content>
            </Card>
          ))
        )}

        {courses.length > 3 && (
          <Text
            variant="bodySmall"
            style={[styles.moreLabel, { color: theme.colors.secondary }]}
          >
            +{courses.length - 3} mata kuliah lainnya
          </Text>
        )}

        <Button
          mode="contained"
          style={styles.actionButton}
          onPress={() => navigation.navigate("CoursesScreen")}
          icon="book-open-page-variant"
        >
          Lihat Semua Mata Kuliah
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  heading: { marginBottom: 20 },
  summaryCard: { borderRadius: 28, marginBottom: 24, padding: 8, elevation: 2 },
  statsRow: { flexDirection: "row", gap: 12, marginTop: 12 },
  sectionTitle: { marginBottom: 12 },
  quickMenuRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  quickMenuItem: { width: "48%", marginBottom: 16 },
  emptyCard: { borderRadius: 20, marginBottom: 16 },
  courseCard: { borderRadius: 20, marginBottom: 10, elevation: 1 },
  courseMeta: { marginTop: 4 },
  moreLabel: { textAlign: "center", marginBottom: 12 },
  actionButton: { marginTop: 8, borderRadius: 20 },
});
