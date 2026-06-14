// ============================================================
// components/FilterChipGroup.tsx – Filter chip SKS
// ============================================================

import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Chip, useTheme } from "react-native-paper";

type FilterChipGroupProps = {
  filter: string;
  setFilter: (f: string) => void;
};

const OPTIONS = ["Semua", "2 SKS", "3 SKS", "4 SKS"];

export const FilterChipGroup: React.FC<FilterChipGroupProps> = ({
  filter,
  setFilter,
}) => {
  const theme = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {OPTIONS.map((o) => (
        <Chip
          key={o}
          selected={filter === o}
          onPress={() => setFilter(o)}
          style={[
            styles.chip,
            filter === o && { backgroundColor: theme.colors.primary },
          ]}
          textStyle={filter === o ? { color: theme.colors.onPrimary } : {}}
          showSelectedCheck={false}
        >
          {o}
        </Chip>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingBottom: 10,
    gap: 8,
  },
  chip: {
    marginRight: 0,
  },
});
