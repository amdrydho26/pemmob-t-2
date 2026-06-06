import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

type MenuCardProps = {
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  onPress: () => void;
};

export function MenuCard({ label, icon, onPress }: MenuCardProps) {
  const theme = useTheme();

  return (
    <Card mode="elevated" onPress={onPress} style={[styles.card, { backgroundColor: theme.colors.surface }]}> 
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: theme.colors.primary + "22" }]}> 
          <MaterialCommunityIcons name={icon} size={22} color={theme.colors.primary} />
        </View>
        <Text variant="bodyLarge" style={styles.label}>
          {label}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    marginBottom: 12,
    flex: 1,
    minHeight: 100,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#1d1d1f",
    fontWeight: "600",
  },
});
