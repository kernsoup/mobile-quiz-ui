import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "@/app/screens/HomeScreen";
import QuizScreen from "@/app/screens/QuizScreen";
import ResultScreen from "@/app/screens/ResultScreen";
import ProfileScreen from "@/app/screens/ProfileScreen";

import { useFonts } from "expo-font";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({
    MainFont: require("@/assets/fonts/dinroundpro_medi.otf")
  })


  if (!loaded) return null;

  return (

    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
  );
}