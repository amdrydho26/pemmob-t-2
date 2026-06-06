import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { ActivityIndicator, Text, useTheme } from "react-native-paper";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "SplashScreen">;

export function SplashScreen({ navigation }: Props) {
  const theme = useTheme();

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigation.replace("MainTabs");
    }, 2000);

    return () => clearTimeout(timeout);
  }, [navigation]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}> 
      <View style={styles.card}> 
        <Text variant="headlineLarge" style={styles.title}>
          Panduan Akademik Mahasiswa
        </Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          Aplikasi panduan kampus untuk mahasiswa.
        </Text>
        <ActivityIndicator animating size="large" style={styles.loader} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    borderRadius: 28,
    padding: 32,
    alignItems: "center",
    elevation: 3,
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    textAlign: "center",
    color: "#707070",
  },
  loader: {
    marginTop: 24,
  },
});
