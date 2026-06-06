import { StyleSheet } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

type AcademicCardProps = {
  title: string;
  value: string;
  subtitle?: string;
};

export function AcademicCard({ title, value, subtitle }: AcademicCardProps) {
  const theme = useTheme();

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}> 
      <Card.Content>
        <Text variant="labelLarge" style={styles.title}>
          {title}
        </Text>
        <Text variant="headlineSmall" style={styles.value}>
          {value}
        </Text>
        {subtitle ? <Text variant="bodyMedium" style={styles.subtitle}>{subtitle}</Text> : null}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
    card: {
    flex: 1,
    borderRadius: 20,
    minHeight: 100,
    justifyContent: "center",
  },
  title: {
    color: "#707070",
    marginBottom: 4,
  },
  value: {
    marginBottom: 4,
  },
  subtitle: {
    color: "#474747",
  },
});
