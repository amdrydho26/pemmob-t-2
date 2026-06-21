// ============================================================
// screens/CoursesScreen.tsx
// Daftar mata kuliah dengan:
// - Data dari AppContext (CRUD)
// - Search realtime (nama, kode, dosen)
// - Filter SKS
// - FAB Tambah Mata Kuliah
// - Modal Add/Edit
// - Empty State
// - Loading State
// ============================================================

import React, { useMemo, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import {
  ActivityIndicator,
  FAB,
  Text,
  useTheme,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { CourseCard } from "../components/CourseCard";
import { EmptyState } from "../components/EmptyState";
import { FilterChipGroup } from "../components/FilterChipGroup";
import { SearchBar } from "../components/SearchBar";
import { useAppContext } from "../contexts/AppContext";
import { CourseFormModal } from "./CourseFormModal";
import { Course } from "../types";

export function CoursesScreen({ navigation }: any) {
  const theme = useTheme();
  const { courses, deleteCourse, loading } = useAppContext();

  // ── UI State ──────────────────────────────────────────────
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [modalVisible, setModalVisible] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);

  // ── Filter + Search (realtime) ────────────────────────────
  const filtered = useMemo(() => {
    let result = [...courses];

    // Filter SKS
    if (filter !== "Semua") {
      const sksNum = parseInt(filter, 10);
      result = result.filter((c) => c.sks === sksNum);
    }

    // Search: nama, kode, dosen
    const q = query.toLowerCase().trim();
    if (q) {
      result = result.filter(
        (c) =>
          c.nama.toLowerCase().includes(q) ||
          c.kode.toLowerCase().includes(q) ||
          c.dosen.toLowerCase().includes(q)
      );
    }

    return result;
  }, [courses, query, filter]);

  // ── Handlers ──────────────────────────────────────────────
  const openAdd = () => {
    setEditCourse(null);
    setModalVisible(true);
  };

  const openEdit = (course: Course) => {
    setEditCourse(course);
    setModalVisible(true);
  };

  const handleDelete = (course: Course) => {
    Alert.alert(
      "Hapus Mata Kuliah",
      `Hapus "${course.nama}"?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => deleteCourse(course.id),
        },
      ]
    );
  };

  const goToDetail = (course: Course) => {
    navigation.navigate("CourseDetailScreen", { course });
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
          Mata Kuliah
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.secondary, marginTop: 4 }}>
          {courses.length} mata kuliah tersimpan
        </Text>
      </View>

      {/* Loading state */}
      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator animating size="large" color={theme.colors.primary} />
          <Text variant="bodyMedium" style={{ color: theme.colors.secondary, marginTop: 12 }}>
            Memuat data...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              <SearchBar query={query} setQuery={setQuery} />
              <FilterChipGroup filter={filter} setFilter={setFilter} />
              {/* Kosong tapi ada query → tampilkan pesan */}
              {filtered.length === 0 && (query || filter !== "Semua") && (
                <View style={styles.noResultWrap}>
                  <Text variant="bodyLarge" style={{ color: theme.colors.secondary }}>
                    Tidak ada hasil untuk "{query || filter}"
                  </Text>
                </View>
              )}
            </>
          }
          ListEmptyComponent={
            !query && filter === "Semua" ? (
              <EmptyState onAdd={openAdd} />
            ) : null
          }
          renderItem={({ item }) => (
            <CourseCard
              item={item}
              onPress={() => goToDetail(item)}
              onEdit={() => openEdit(item)}
              onDelete={() => handleDelete(item)}
            />
          )}
        />
      )}

      {/* FAB Tambah */}
      {!loading && (
        <FAB
          icon="plus"
          label="Tambah"
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          color={theme.colors.onPrimary}
          onPress={openAdd}
        />
      )}

      {/* Modal Form */}
      <CourseFormModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        editCourse={editCourse}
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
    paddingBottom: 12,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100, // ruang untuk FAB
  },
  loadingWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noResultWrap: {
    paddingVertical: 32,
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    borderRadius: 20,
  },
});
