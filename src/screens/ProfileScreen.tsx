import { Alert, Linking, StyleSheet, View } from "react-native";
import { Button, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProfileHeader } from "../components/ProfileHeader";

export function ProfileScreen() {
  const theme = useTheme();

  const sendEmail = async () => {
    try {
      await Linking.openURL("mailto:dosen@kampus.ac.id");
    } catch {
      Alert.alert("Email gagal dibuka", "Periksa aplikasi email Anda.");
    }
  };

  const openCampusLocation = async () => {
    try {
      await Linking.openURL("https://maps.google.com/?q=Universitas");
    } catch {
      Alert.alert("Lokasi gagal dibuka", "Periksa koneksi internet atau aplikasi Maps Anda.");
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={["top"]}>
      <View style={styles.content}>
        <ProfileHeader
          name="Ahmad Ridho"
          nim="233510100"
          program="Teknik Informatika"
          fakultas="Teknik"
          semester="6"
          email="ahmadridho@student.uir.ac.id"
        />

        <View style={styles.buttonGroup}>
          <Button mode="contained" onPress={sendEmail} style={styles.button}>Kirim Email</Button>
          <Button mode="outlined" onPress={openCampusLocation} style={styles.button}>Lihat Lokasi Kampus</Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 28,
  },
  buttonGroup: {
    marginTop: 24,
  },
  button: {
    borderRadius: 20,
    marginBottom: 12,
  },
});
