import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, Linking, ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { AcademicCard } from "../components/AcademicCard";
import { MenuCard } from "../components/MenuCard";
import { getRegisteredCourses } from "../services/storage";
import { Course } from "../types";

const student = {
  name: "Ahmad Ridho",
  nim: "233510100",
  jurusan: "Teknik Informatika",
  semester: "6",
  ipk: "3.82",
};

const quickMenu = [
  { label: "Daftar Mata Kuliah", icon: "book-plus", action: "courses" },
  { label: "Hubungi Dosen", icon: "phone", action: "call" },
  { label: "Lokasi Kampus", icon: "map-marker", action: "maps" },
  { label: "Kirim Email", icon: "email", action: "email" },
] as const;

export function HomeScreen({ navigation }: any) {
  const theme = useTheme();
  const [registeredCourses, setRegisteredCourses] = useState<Course[]>([]);

  const loadCourses = useCallback(async () => {
    const items = await getRegisteredCourses();
    setRegisteredCourses(items);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCourses();
    }, [loadCourses])
  );

  const handleAction = async (action: typeof quickMenu[number]["action"]) => {
    try {
      switch (action) {
        case "courses":
          navigation.navigate("CoursesScreen");
          return;
        case "call":
          await Linking.openURL("tel:+6281234567890");
          return;
        case "maps":
          await Linking.openURL("https://maps.google.com/?q=Universitas");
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
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text variant="headlineMedium" style={styles.heading}>Selamat datang, {student.name}</Text>
      <Card style={styles.summaryCard}> 
        <Card.Content>
          <Text variant="titleLarge">Ringkasan Akademik</Text>
          <View style={styles.statsRow}>
            <AcademicCard title="NIM" value={student.nim} />
            <AcademicCard title="Semester" value={student.semester} />
          </View>
          <View style={styles.statsRow}>
            <AcademicCard title="Jurusan" value={student.jurusan} />
            <AcademicCard title="IPK" value={student.ipk} />
          </View>
        </Card.Content>
      </Card>

      <Text variant="titleLarge" style={styles.sectionTitle}>Quick Menu</Text>
      <View style={styles.quickMenuRow}>
        {quickMenu.map((item) => (
          <View key={item.label} style={styles.quickMenuItem}>
            <MenuCard icon={item.icon} label={item.label} onPress={() => handleAction(item.action)} />
          </View>
        ))}
      </View>

      <Text variant="titleLarge" style={styles.sectionTitle}>Mata Kuliah Terdaftar</Text>
      {registeredCourses.length === 0 ? (
        <Card style={styles.emptyCard}> 
          <Card.Content>
            <Text variant="bodyMedium" style={{ color: theme.colors.secondary }}>
              Belum ada mata kuliah terdaftar. Tambahkan dari halaman Mata Kuliah.
            </Text>
          </Card.Content>
        </Card>
      ) : (
        registeredCourses.map((course) => (
          <Card key={course.id} style={styles.courseCard} onPress={() => navigation.navigate("CourseDetailScreen", { course })}>
            <Card.Content>
              <Text variant="titleMedium">{course.nama}</Text>
              <Text variant="bodyMedium" style={styles.courseMeta}>{course.kode} • {course.sks} SKS</Text>
              <Text variant="bodySmall" numberOfLines={2}>{course.dosen}</Text>
            </Card.Content>
          </Card>
        ))
      )}

      <Button mode="contained" style={styles.actionButton} onPress={() => navigation.navigate("CoursesScreen")}>Lihat Semua Mata Kuliah</Button>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    marginBottom: 24,
  },
  summaryCard: {
    borderRadius: 28,
    marginBottom: 24,
    padding: 8,
    backgroundColor: "#ffffff",
  },
    statsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  quickMenuRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  quickMenuItem: {
    width: "48%",
    marginBottom: 16,
  },
  emptyCard: {
    borderRadius: 28,
    padding: 18,
    marginBottom: 24,
  },
  courseCard: {
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: "#ffffff",
  },
  courseMeta: {
    marginVertical: 4,
    color: "#707070",
  },
  actionButton: {
    marginTop: 12,
    borderRadius: 20,
  },
});
