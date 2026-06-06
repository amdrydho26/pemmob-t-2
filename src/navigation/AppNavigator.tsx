import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CourseDetailScreen } from "../screens/CourseDetailScreen";
import { SplashScreen } from "../screens/SplashScreen";
import { RootStackParamList } from "../types";
import { BottomTabs } from "./BottomTabs";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="CourseDetailScreen" component={CourseDetailScreen} />
    </Stack.Navigator>
  );
}
