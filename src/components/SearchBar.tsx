// ============================================================
// components/SearchBar.tsx – Search bar untuk pencarian mata kuliah
// ============================================================

import React from "react";
import { StyleSheet } from "react-native";
import { Searchbar, useTheme } from "react-native-paper";

type SearchBarProps = {
  query: string;
  setQuery: (s: string) => void;
  placeholder?: string;
};

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  setQuery,
  placeholder = "Cari nama, kode, atau dosen...",
}) => {
  const theme = useTheme();

  return (
    <Searchbar
      placeholder={placeholder}
      value={query}
      onChangeText={setQuery}
      style={[styles.search, { backgroundColor: theme.colors.surface }]}
      inputStyle={{ color: theme.colors.onSurface }}
      iconColor={theme.colors.primary}
    />
  );
};

const styles = StyleSheet.create({
  search: {
    marginBottom: 10,
    borderRadius: 16,
    elevation: 1,
  },
});
