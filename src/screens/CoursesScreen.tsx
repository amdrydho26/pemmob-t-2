import { FlatList, StyleSheet, View } from "react-native";
import { Button, Card, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { courses } from "../data/courses";
import { Course } from "../types";

export function CoursesScreen({ navigation }: any) {
  const theme = useTheme();

  const renderCourse = ({ item }: { item: Course }) => (
    <Card style={styles.courseCard} onPress={() => navigation.navigate("CourseDetailScreen", { course: item })}>
      <Card.Content>
        <Text variant="titleLarge">{item.nama}</Text>
        <Text variant="bodyMedium" style={styles.courseMeta}>{item.kode} • {item.sks} SKS</Text>
        <Text variant="bodySmall" numberOfLines={2}>{item.dosen}</Text>
      </Card.Content>
      <Card.Actions style={styles.cardActions}>
        <Button mode="outlined" onPress={() => navigation.navigate("CourseDetailScreen", { course: item })}>Lihat Detail</Button>
      </Card.Actions>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={["top"]}>
      <View style={styles.header}>
        <Text variant="headlineMedium">Mata Kuliah</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>Pilih mata kuliah dan lihat detail untuk mendaftar.</Text>
      </View>
      <FlatList
        data={courses}
        renderItem={renderCourse}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 28,
  },
  subtitle: {
    color: "#707070",
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 16,
  },
  courseCard: {
    borderRadius: 24,
    marginBottom: 16,
        backgroundColor: "#ffffff",
  },
  courseMeta: {
    marginTop: 8,
    color: "#707070",
  },
  cardActions: {
    justifyContent: "flex-end",
  },
});
