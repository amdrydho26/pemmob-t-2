// ============================================================
// components/SettingItem.tsx – Baris pengaturan dengan label + kontrol
// ============================================================

import React from "react";
import { StyleSheet, View } from "react-native";
import { Switch, Text, useTheme } from "react-native-paper";

type SettingItemProps = {
  label: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  disabled?: boolean;
};

export const SettingItem: React.FC<SettingItemProps> = ({
  label,
  subtitle,
  value,
  onValueChange,
  disabled = false,
}) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { borderBottomColor: theme.colors.outline }]}>
      <View style={styles.labelGroup}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onSurface }}>
          {label}
        </Text>
        {subtitle ? (
          <Text variant="bodySmall" style={{ color: theme.colors.secondary }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <Switch value={value} onValueChange={onValueChange} disabled={disabled} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  labelGroup: {
    flex: 1,
    marginRight: 12,
  },
});
