// ============================================================
// screens/CourseFormModal.tsx
// Modal untuk TAMBAH dan EDIT Mata Kuliah
// Validasi: nama ≥3 karakter, kode wajib, sks 2-6, dosen wajib
// ============================================================

import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import {
  Button,
  HelperText,
  Modal,
  Portal,
  Snackbar,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { Course, CourseFormData } from "../types";
import { useAppContext } from "../contexts/AppContext";

type CourseFormModalProps = {
  visible: boolean;
  onDismiss: () => void;
  /** Jika ada course → mode edit; jika null → mode tambah */
  editCourse?: Course | null;
};

const EMPTY_FORM: CourseFormData = {
  nama: "",
  kode: "",
  sks: "3",
  dosen: "",
  catatan: "",
};

export function CourseFormModal({
  visible,
  onDismiss,
  editCourse,
}: CourseFormModalProps) {
  const theme = useTheme();
  const { addCourse, updateCourse, postCourse } = useAppContext();

  const [form, setForm] = useState<CourseFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<CourseFormData>>({});
  const [saving, setSaving] = useState(false);

  // Snackbar untuk feedback server
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");

  const isEdit = !!editCourse;

  // ── Isi form saat edit ────────────────────────────────────
  useEffect(() => {
    if (editCourse) {
      setForm({
        nama: editCourse.nama,
        kode: editCourse.kode,
        sks: String(editCourse.sks),
        dosen: editCourse.dosen,
        catatan: editCourse.catatan ?? "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editCourse, visible]);

  // ── Validasi ──────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Partial<CourseFormData> = {};

    if (form.nama.trim().length < 3) {
      newErrors.nama = "Nama mata kuliah minimal 3 karakter";
    }
    if (!form.kode.trim()) {
      newErrors.kode = "Kode mata kuliah wajib diisi";
    }
    const sksNum = parseInt(form.sks, 10);
    if (isNaN(sksNum) || sksNum < 2 || sksNum > 6) {
      newErrors.sks = "SKS harus antara 2 sampai 6";
    }
    if (!form.dosen.trim()) {
      newErrors.dosen = "Nama dosen wajib diisi";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;

    setSaving(true);
    try {
      const courseData: Course = {
        id: editCourse?.id ?? `c_${Date.now()}`,
        nama: form.nama.trim(),
        kode: form.kode.trim().toUpperCase(),
        sks: parseInt(form.sks, 10),
        dosen: form.dosen.trim(),
        deskripsi: editCourse?.deskripsi ?? "",
        catatan: form.catatan.trim(),
      };

      if (isEdit) {
        // Mode Edit: update lokal saja
        updateCourse(courseData);
        onDismiss();
      } else {
        // Mode Tambah: simpan lokal + POST ke server
        const result = await postCourse(courseData);

        // Jika ada pesan tentang server error, tampilkan snackbar
        if (result.message && result.message.includes("Server tidak")) {
          setSnackMessage(result.message);
          setSnackVisible(true);
          // Tunda dismiss agar snackbar sempat terlihat
          setTimeout(() => onDismiss(), 3500);
        } else {
          onDismiss();
        }
      }
    } catch (e) {
      console.warn("CourseFormModal submit error", e);
      setSnackMessage("Gagal menyimpan data. Silakan coba lagi.");
      setSnackVisible(true);
    } finally {
      setSaving(false);
    }
  };

  const setField = (field: keyof CourseFormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[
          styles.modal,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <Text
              variant="titleLarge"
              style={[styles.title, { color: theme.colors.onSurface }]}
            >
              {isEdit ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
            </Text>

            {/* Nama */}
            <TextInput
              label="Nama Mata Kuliah *"
              value={form.nama}
              onChangeText={setField("nama")}
              mode="outlined"
              style={styles.input}
              error={!!errors.nama}
              maxLength={100}
            />
            <HelperText type="error" visible={!!errors.nama}>
              {errors.nama}
            </HelperText>

            {/* Kode */}
            <TextInput
              label="Kode Mata Kuliah *"
              value={form.kode}
              onChangeText={setField("kode")}
              mode="outlined"
              style={styles.input}
              error={!!errors.kode}
              autoCapitalize="characters"
              maxLength={20}
            />
            <HelperText type="error" visible={!!errors.kode}>
              {errors.kode}
            </HelperText>

            {/* SKS */}
            <TextInput
              label="Jumlah SKS * (2–6)"
              value={form.sks}
              onChangeText={setField("sks")}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
              error={!!errors.sks}
              maxLength={1}
            />
            <HelperText type="error" visible={!!errors.sks}>
              {errors.sks}
            </HelperText>

            {/* Dosen */}
            <TextInput
              label="Nama Dosen *"
              value={form.dosen}
              onChangeText={setField("dosen")}
              mode="outlined"
              style={styles.input}
              error={!!errors.dosen}
              maxLength={100}
            />
            <HelperText type="error" visible={!!errors.dosen}>
              {errors.dosen}
            </HelperText>

            {/* Catatan */}
            <TextInput
              label="Catatan (opsional)"
              value={form.catatan}
              onChangeText={setField("catatan")}
              mode="outlined"
              style={styles.input}
              multiline
              numberOfLines={3}
              maxLength={300}
            />

            {/* Tombol */}
            <View style={styles.buttonRow}>
              <Button
                mode="outlined"
                onPress={onDismiss}
                style={styles.btn}
                disabled={saving}
              >
                Batal
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                style={styles.btn}
                loading={saving}
                disabled={saving}
              >
                {isEdit ? "Simpan" : "Tambah"}
              </Button>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>

      {/* Snackbar feedback server error - di dalam Portal agar z-index benar */}
      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={3000}
        style={{ backgroundColor: theme.colors.surfaceVariant }}
        action={{
          label: "OK",
          onPress: () => setSnackVisible(false),
        }}
      >
        <Text style={{ color: theme.colors.onSurfaceVariant, fontSize: 13 }}>
          {snackMessage}
        </Text>
      </Snackbar>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 20,
    borderRadius: 28,
    padding: 24,
    maxHeight: "90%",
  },
  title: {
    marginBottom: 16,
    fontWeight: "700",
  },
  input: {
    marginBottom: 0,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 16,
  },
  btn: {
    borderRadius: 20,
    minWidth: 100,
  },
});
