// ============================================================
// screens/CoursesScreen.tsx
// Daftar mata kuliah dengan:
// - Data dari AppContext (CRUD) [LAMA]
// - Search realtime (nama, kode, dosen) [LAMA]
// - Filter SKS [LAMA]
// - FAB Tambah Mata Kuliah [LAMA]
// - Modal Add/Edit [LAMA]
// - Empty State [LAMA]
// - Loading State [LAMA]
//
// v2 – Networking:
// - Tombol "Sync from Server" [BARU]
// - Pull-to-Refresh dengan RefreshControl [BARU]
// - Indikator Online/Offline [BARU]
// - Snackbar feedback sukses/error [BARU]
// ============================================================

import React, { useCallback, useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import {
  ActivityIndicator,
  Button,
  FAB,
  Snackbar,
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
  const {
    courses,
    deleteCourse,
    loading,
    isOnline,
    isSyncing,
    syncCourses,
  } = useAppContext();

  // ── UI State ──────────────────────────────────────────────
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [modalVisible, setModalVisible] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Snackbar state
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackError, setSnackError] = useState(false);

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

  // ── Snackbar Helpers ──────────────────────────────────────

  const showSnack = (message: string, isError = false) => {
    setSnackMessage(message);
    setSnackError(isError);
    setSnackVisible(true);
  };

  // ── Sync Handler ──────────────────────────────────────────

  const handleSync = useCallback(async () => {
    const result = await syncCourses();
    showSnack(result.message, !result.success);
  }, [syncCourses]);

  // ── Pull-to-Refresh ───────────────────────────────────────

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const result = await syncCourses();
      showSnack(result.message, !result.success);
    } finally {
      setIsRefreshing(false);
    }
  }, [syncCourses]);

  // ── CRUD Handlers ─────────────────────────────────────────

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
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
              Mata Kuliah
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.secondary, marginTop: 4 }}
            >
              {courses.length} mata kuliah tersimpan
            </Text>
          </View>

          {/* Indikator Online/Offline */}
          <View
            style={[
              styles.onlineBadge,
              {
                backgroundColor: isOnline
                  ? "rgba(34, 197, 94, 0.15)"
                  : "rgba(239, 68, 68, 0.15)",
                borderColor: isOnline ? "#22c55e" : "#ef4444",
              },
            ]}
          >
            <Text
              variant="labelSmall"
              style={{
                color: isOnline ? "#16a34a" : "#dc2626",
                fontWeight: "700",
              }}
            >
              {isOnline ? "🟢 Online" : "🔴 Offline"}
            </Text>
          </View>
        </View>

        {/* Tombol Sync */}
        <Button
          mode="outlined"
          icon={isSyncing ? undefined : "sync"}
          onPress={handleSync}
          disabled={isSyncing || !isOnline}
          loading={isSyncing}
          style={[
            styles.syncButton,
            {
              borderColor: isSyncing
                ? theme.colors.secondary
                : theme.colors.primary,
            },
          ]}
          labelStyle={{ fontSize: 13 }}
          compact
        >
          {isSyncing ? "Menyinkronkan..." : "Sync from Server"}
        </Button>
      </View>

      {/* Loading state */}
      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator animating size="large" color={theme.colors.primary} />
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.secondary, marginTop: 12 }}
          >
            Memuat data...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          // Pull-to-Refresh
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
              title="Menarik untuk memperbarui..."
              titleColor={theme.colors.secondary}
            />
          }
          ListHeaderComponent={
            <>
              <SearchBar query={query} setQuery={setQuery} />
              <FilterChipGroup filter={filter} setFilter={setFilter} />
              {/* Kosong tapi ada query → tampilkan pesan */}
              {filtered.length === 0 && (query || filter !== "Semua") && (
                <View style={styles.noResultWrap}>
                  <Text
                    variant="bodyLarge"
                    style={{ color: theme.colors.secondary }}
                  >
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

      {/* Snackbar Feedback */}
      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={3500}
        style={{
          backgroundColor: snackError
            ? theme.colors.errorContainer
            : theme.colors.secondaryContainer,
          marginBottom: 90,
        }}
        action={{
          label: "Tutup",
          onPress: () => setSnackVisible(false),
          textColor: snackError
            ? theme.colors.onErrorContainer
            : theme.colors.onSecondaryContainer,
        }}
      >
        <Text
          style={{
            color: snackError
              ? theme.colors.onErrorContainer
              : theme.colors.onSecondaryContainer,
          }}
        >
          {snackMessage}
        </Text>
      </Snackbar>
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
    gap: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  headerText: {
    flex: 1,
  },
  onlineBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: "flex-start",
    marginLeft: 12,
  },
  syncButton: {
    alignSelf: "flex-start",
    borderRadius: 20,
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
