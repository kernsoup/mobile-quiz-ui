import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import EditProfileScreen from "@/app/screens/EditProfileScreen";
import HomeScreen from "@/app/screens/HomeScreen";
import ProfileScreen from "@/app/screens/ProfileScreen";
import QuizScreen from "@/app/screens/QuizScreen";
import ResultScreen from "@/app/screens/ResultScreen";
import SettingsScreen from "@/app/screens/SettingsScreen";
import { LanguageProvider } from "@/components/LanguageContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { useFonts } from "expo-font";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({
    MainFont: require("@/assets/fonts/dinroundpro_medi.otf")
  })


  if (!loaded) return null;

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="Result" component={ResultScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </LanguageProvider>
    </ThemeProvider>
  );
}