import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTheme } from "react-native-paper";
import { CoursesScreen } from "../screens/CoursesScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { BottomTabParamList } from "../types";

const Tab = createBottomTabNavigator<BottomTabParamList>();

export function BottomTabs() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondary,
        tabBarStyle: {
          borderTopColor: theme.colors.outline,
          backgroundColor: theme.colors.surface,
          elevation: 6,
          height: 64,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          paddingBottom: 4,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === "HomeScreen"
              ? "home"
              : route.name === "CoursesScreen"
              ? "book-open-page-variant"
              : route.name === "ProfileScreen"
              ? "account-circle"
              : "cog";
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeScreen" component={HomeScreen} options={{ title: "Home" }} />
      <Tab.Screen name="CoursesScreen" component={CoursesScreen} options={{ title: "Mata Kuliah" }} />
      <Tab.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: "Profil" }} />
      <Tab.Screen name="SettingsScreen" component={SettingsScreen} options={{ title: "Pengaturan" }} />
    </Tab.Navigator>
  );
}
