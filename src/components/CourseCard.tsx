// ============================================================
// components/CourseCard.tsx – Kartu mata kuliah dengan Edit/Delete
// ============================================================

import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, Button, IconButton, useTheme } from "react-native-paper";
import { Course } from "../types";

type CourseCardProps = {
  item: Course;
  onPress: () => void;   // Lihat detail
  onEdit: () => void;    // Edit mata kuliah
  onDelete: () => void;  // Hapus mata kuliah
};

export const CourseCard: React.FC<CourseCardProps> = ({
  item,
  onPress,
  onEdit,
  onDelete,
}) => {
  const theme = useTheme();

  return (
    <Card
      style={[styles.card, { backgroundColor: theme.colors.surface }]}
      onPress={onPress}
    >
      <Card.Content>
        <View style={styles.headerRow}>
          <View style={styles.titleGroup}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
              {item.nama}
            </Text>
            <Text
              variant="bodySmall"
              style={[styles.meta, { color: theme.colors.secondary }]}
            >
              {item.kode} • {item.sks} SKS
            </Text>
          </View>
          <View style={styles.actions}>
            <IconButton
              icon="pencil"
              size={18}
              iconColor={theme.colors.primary}
              onPress={onEdit}
              accessibilityLabel="Edit mata kuliah"
            />
            <IconButton
              icon="delete"
              size={18}
              iconColor={theme.colors.error}
              onPress={onDelete}
              accessibilityLabel="Hapus mata kuliah"
            />
          </View>
        </View>
        <Text
          variant="bodySmall"
          numberOfLines={1}
          style={{ color: theme.colors.secondary }}
        >
          {item.dosen}
        </Text>
      </Card.Content>
      <Card.Actions style={styles.cardActions}>
        <Button mode="text" compact onPress={onPress}>
          Lihat Detail
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    marginBottom: 12,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  titleGroup: {
    flex: 1,
  },
  meta: {
    marginTop: 4,
  },
  actions: {
    flexDirection: "row",
    marginRight: -8,
    marginTop: -4,
  },
  cardActions: {
    justifyContent: "flex-end",
    paddingTop: 0,
  },
});
