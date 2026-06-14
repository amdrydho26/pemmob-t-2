// ============================================================
// screens/EditProfileScreen.tsx
// Edit profil mahasiswa – simpan ke AsyncStorage via AppContext
// ============================================================

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import {
  Button,
  HelperText,
  Snackbar,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppContext } from "../contexts/AppContext";
import { Profile, RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "EditProfileScreen">;

export function EditProfileScreen({ navigation }: Props) {
  const theme = useTheme();
  const { profile, setProfile } = useAppContext();

  // ── Form State ────────────────────────────────────────────
  const [nim, setNim] = useState(profile?.nim ?? "");
  const [nama, setNama] = useState(profile?.nama ?? "");
  const [semester, setSemester] = useState(profile?.semester ?? "");
  const [program, setProgram] = useState(profile?.program ?? "");
  const [fakultas, setFakultas] = useState(profile?.fakultas ?? "");
  const [email, setEmail] = useState(profile?.email ?? "");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [snackVisible, setSnackVisible] = useState(false);

  // Sync jika profile di-reload
  useEffect(() => {
    if (profile) {
      setNim(profile.nim);
      setNama(profile.nama);
      setSemester(profile.semester);
      setProgram(profile.program ?? "");
      setFakultas(profile.fakultas ?? "");
      setEmail(profile.email ?? "");
    }
  }, [profile]);

  // ── Validasi ──────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!nim.trim()) newErrors.nim = "NIM wajib diisi";
    if (nama.trim().length < 3) newErrors.nama = "Nama minimal 3 karakter";
    if (!semester.trim()) newErrors.semester = "Semester wajib diisi";
    else {
      const s = parseInt(semester, 10);
      if (isNaN(s) || s < 1 || s > 14) newErrors.semester = "Semester antara 1–14";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Save ──────────────────────────────────────────────────
  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const updated: Profile = {
        nim: nim.trim(),
        nama: nama.trim(),
        semester: semester.trim(),
        program: program.trim() || "Teknik Informatika",
        fakultas: fakultas.trim() || "Teknik",
        email: email.trim(),
      };
      setProfile(updated);
      setSnackVisible(true);
      setTimeout(() => navigation.goBack(), 1200);
    } catch (e) {
      Alert.alert("Error", "Gagal menyimpan profil.");
      console.warn("EditProfileScreen save error", e);
    } finally {
      setSaving(false);
    }
  };

  const err = (field: string) => ({
    error: !!errors[field],
  });

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Button
              icon="arrow-left"
              mode="text"
              onPress={() => navigation.goBack()}
              compact
              style={styles.backBtn}
            >
              Kembali
            </Button>
            <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
              Edit Profil
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.secondary, marginTop: 4 }}
            >
              Data tersimpan otomatis ke perangkat Anda
            </Text>
          </View>

          {/* Form */}
          <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
            {/* NIM */}
            <TextInput
              label="NIM *"
              value={nim}
              onChangeText={setNim}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
              {...err("nim")}
            />
            <HelperText type="error" visible={!!errors.nim}>{errors.nim}</HelperText>

            {/* Nama */}
            <TextInput
              label="Nama Lengkap *"
              value={nama}
              onChangeText={setNama}
              mode="outlined"
              style={styles.input}
              {...err("nama")}
            />
            <HelperText type="error" visible={!!errors.nama}>{errors.nama}</HelperText>

            {/* Semester */}
            <TextInput
              label="Semester * (1–14)"
              value={semester}
              onChangeText={setSemester}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
              maxLength={2}
              {...err("semester")}
            />
            <HelperText type="error" visible={!!errors.semester}>{errors.semester}</HelperText>

            {/* Program Studi */}
            <TextInput
              label="Program Studi"
              value={program}
              onChangeText={setProgram}
              mode="outlined"
              style={styles.input}
              placeholder="Teknik Informatika"
            />
            <HelperText type="info" visible>Opsional</HelperText>

            {/* Fakultas */}
            <TextInput
              label="Fakultas"
              value={fakultas}
              onChangeText={setFakultas}
              mode="outlined"
              style={styles.input}
              placeholder="Teknik"
            />
            <HelperText type="info" visible>Opsional</HelperText>

            {/* Email */}
            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <HelperText type="info" visible>Opsional</HelperText>
          </View>

          {/* Save Button */}
          <Button
            mode="contained"
            onPress={handleSave}
            loading={saving}
            disabled={saving}
            style={styles.saveBtn}
            icon="content-save"
          >
            {saving ? "Menyimpan..." : "Simpan Profil"}
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Snackbar sukses */}
      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={1500}
        style={{ backgroundColor: theme.colors.primary }}
      >
        Profil berhasil disimpan!
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 40 },
  header: { padding: 20, paddingTop: 8 },
  backBtn: { alignSelf: "flex-start", marginBottom: 8, marginLeft: -8 },
  card: {
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 20,
    elevation: 2,
    marginBottom: 20,
  },
  input: { marginBottom: 0 },
  saveBtn: {
    marginHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 4,
  },
});
