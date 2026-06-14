// ============================================================
// components/ProfileHeader.tsx – Header profil mahasiswa
// Data diambil dari AppContext (bukan prop hardcoded)
// ============================================================

import { StyleSheet, View } from "react-native";
import { Avatar, Card, Text, useTheme } from "react-native-paper";
import { useAppContext } from "../contexts/AppContext";

export function ProfileHeader() {
  const theme = useTheme();
  const { profile } = useAppContext();

  // Fallback jika profil belum diisi
  const nama = profile?.nama ?? "Nama Mahasiswa";
  const nim = profile?.nim ?? "-";
  const program = profile?.program ?? "Teknik Informatika";
  const fakultas = profile?.fakultas ?? "Teknik";
  const semester = profile?.semester ?? "-";
  const email = profile?.email ?? "-";

  const initials = nama
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <Card.Content>
        <View style={styles.headerRow}>
          <Avatar.Text
            size={80}
            label={initials}
            style={{ backgroundColor: theme.colors.primary }}
            labelStyle={{ color: theme.colors.onPrimary }}
          />
          <View style={styles.details}>
            <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
              {nama}
            </Text>
            <Text
              variant="bodyMedium"
              style={[styles.subText, { color: theme.colors.secondary }]}
            >
              {nim}
            </Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          <InfoItem label="Program Studi" value={program} />
          <InfoItem label="Fakultas" value={fakultas} />
          <InfoItem label="Semester" value={semester} />
          <InfoItem label="Email" value={email} />
        </View>
      </Card.Content>
    </Card>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.infoItem}>
      <Text variant="labelMedium" style={{ color: theme.colors.secondary }}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    marginBottom: 20,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  details: {
    flex: 1,
    marginLeft: 16,
  },
  subText: {
    marginTop: 4,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -8,
  },
  infoItem: {
    minWidth: "45%",
    marginHorizontal: 8,
    marginBottom: 14,
  },
});
