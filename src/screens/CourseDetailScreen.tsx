import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Alert, Linking, Share, StyleSheet, View } from "react-native";
import { Button, Card, Text, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { registerCourse } from "../services/storage";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "CourseDetailScreen">;

export function CourseDetailScreen({ route, navigation }: Props) {
  const { course } = route.params;
  const theme = useTheme();
  const [saving, setSaving] = useState(false);

  const handleRegister = async () => {
    setSaving(true);
    const result = await registerCourse(course);
    setSaving(false);

    Alert.alert(result.success ? "Berhasil" : "Informasi", result.message, [
      { text: "OK", onPress: () => result.success && navigation.goBack() },
    ]);
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: `Saya mengambil mata kuliah ${course.nama} semester ini.` });
    } catch (error) {
      console.warn(error);
    }
  };

  const handleCall = async () => {
    const phoneUrl = "tel:+6281234567890";
    const waUrl = "https://wa.me/6281234567890";

    try {
      const supported = await Linking.canOpenURL(phoneUrl);
      await Linking.openURL(supported ? phoneUrl : waUrl);
    } catch {
      try {
        await Linking.openURL(waUrl);
      } catch {
        Alert.alert("Tidak dapat menghubungi dosen saat ini.");
      }
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={["top"]}>
      <View style={styles.header}>
        <Text variant="headlineMedium">{course.nama}</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>{course.kode} • {course.sks} SKS</Text>
      </View>
      <Card style={styles.detailCard}> 
        <Card.Content>
          <Text variant="titleLarge">Dosen</Text>
          <Text variant="bodyLarge" style={styles.value}>{course.dosen}</Text>
          <Text variant="titleLarge" style={styles.section}>Deskripsi</Text>
          <Text variant="bodyMedium" style={styles.description}>{course.deskripsi}</Text>
        </Card.Content>
      </Card>

      <View style={styles.actionArea}>
        <Button mode="contained" onPress={handleRegister} loading={saving} style={styles.button}>Daftar Mata Kuliah</Button>
        <Button mode="contained" onPress={handleCall} style={styles.button}>Hubungi Dosen</Button>
        <Button mode="outlined" onPress={handleShare} style={styles.button}>Bagikan Mata Kuliah</Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  subtitle: {
    color: "#707070",
    marginTop: 4,
  },
  detailCard: {
    borderRadius: 28,
    marginHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#ffffff",
  },
  section: {
    marginTop: 20,
  },
  value: {
    marginTop: 8,
    color: "#1d1d1f",
  },
  description: {
    marginTop: 8,
    color: "#474747",
  },
  actionArea: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  button: {
    borderRadius: 20,
    marginBottom: 12,
  },
});
