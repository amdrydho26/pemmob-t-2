// ============================================================
// screens/ProfileScreen.tsx
// Data dari AppContext (bukan hardcoded)
// Tombol Edit Profil → EditProfileScreen
// Tombol Email & Lokasi Kampus (Linking API)
// ============================================================

import { Alert, Linking, ScrollView, StyleSheet, View } from "react-native";
import { Button, Card, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProfileHeader } from "../components/ProfileHeader";
import { useAppContext } from "../contexts/AppContext";

export function ProfileScreen({ navigation }: any) {
  const theme = useTheme();
  const { profile } = useAppContext();

  const sendEmail = async () => {
    const email = profile?.email ?? "dosen@kampus.ac.id";
    try {
      await Linking.openURL(`mailto:${email}`);
    } catch {
      Alert.alert("Email gagal dibuka", "Periksa aplikasi email Anda.");
    }
  };

  const openCampusLocation = async () => {
    try {
      await Linking.openURL("https://maps.google.com/?q=Universitas+Islam+Riau");
    } catch {
      Alert.alert("Lokasi gagal dibuka", "Periksa koneksi internet Anda.");
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.heading}>
          <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
            Profil
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.secondary, marginTop: 4 }}
          >
            Data mahasiswa Anda
          </Text>
        </View>

        {/* Profile Card */}
        <ProfileHeader />

        {/* Jika profil belum diisi → prompt */}
        {!profile && (
          <Card
            style={[styles.promptCard, { backgroundColor: theme.colors.surfaceVariant }]}
          >
            <Card.Content>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                Profil belum diisi. Tap "Edit Profil" untuk mengisi data Anda.
              </Text>
            </Card.Content>
          </Card>
        )}

        {/* Actions */}
        <View style={styles.buttonGroup}>
          <Button
            mode="contained"
            icon="account-edit"
            onPress={() => navigation.navigate("EditProfileScreen")}
            style={styles.button}
          >
            Edit Profil
          </Button>
          <Button
            mode="contained-tonal"
            icon="email"
            onPress={sendEmail}
            style={styles.button}
          >
            Kirim Email
          </Button>
          <Button
            mode="outlined"
            icon="map-marker"
            onPress={openCampusLocation}
            style={styles.button}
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
  content: { padding: 20, paddingTop: 28, paddingBottom: 40 },
  heading: { marginBottom: 20 },
  promptCard: { borderRadius: 20, marginBottom: 16 },
  buttonGroup: { marginTop: 8 },
  button: { borderRadius: 20, marginBottom: 12 },
});
