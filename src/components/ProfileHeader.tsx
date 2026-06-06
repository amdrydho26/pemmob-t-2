import { StyleSheet, View } from "react-native";
import { Avatar, Card, Text, useTheme } from "react-native-paper";

type ProfileHeaderProps = {
  name: string;
  nim: string;
  program: string;
  fakultas: string;
  semester: string;
  email: string;
};

export function ProfileHeader({ name, nim, program, fakultas, semester, email }: ProfileHeaderProps) {
  const theme = useTheme();

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}> 
      <Card.Content>
        <View style={styles.headerRow}>
          <Avatar.Text size={84} label={name.split(" ").map((part) => part[0]).join("")} />
          <View style={styles.details}>
            <Text variant="titleLarge">{name}</Text>
            <Text variant="bodyMedium" style={styles.subText}>{nim}</Text>
          </View>
        </View>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text variant="labelLarge">Program Studi</Text>
            <Text variant="bodyLarge">{program}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text variant="labelLarge">Fakultas</Text>
            <Text variant="bodyLarge">{fakultas}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text variant="labelLarge">Semester</Text>
            <Text variant="bodyLarge">{semester}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text variant="labelLarge">Email</Text>
            <Text variant="bodyLarge">{email}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  subText: {
    marginTop: 4,
    color: "#707070",
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -8,
  },
  infoItem: {
    minWidth: "45%",
    marginHorizontal: 8,
    marginBottom: 16,
  },
});
