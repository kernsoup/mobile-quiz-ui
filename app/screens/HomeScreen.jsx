import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, Animated, TouchableWithoutFeedback } from "react-native";
import Button from "@/components/Button";
import { Image } from "expo-image";
import styles from "../../assets/styles/Home.style.js";


export default function HomeScreen({ navigation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;

  const toggleMenu = () => {
    Animated.timing(slideAnim, {
      toValue: menuOpen ? -250 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
    if (menuOpen) {
      setTimeout(() => {
      setMenuOpen(!menuOpen);
    }, 300);
    } else {
      setMenuOpen(!menuOpen);
    }
  };

  return (

    <View style={styles.container}>

      {menuOpen && (
        <TouchableWithoutFeedback onPress={toggleMenu}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}

      <Image
        source={require("../../assets/images/background-app.png")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
        }}
      />

      <TouchableOpacity style={styles.menuButton} onPress={toggleMenu}>
        <Text style={styles.menuText}>☰</Text>
      </TouchableOpacity>

      <Animated.View
        style={[styles.menu, { transform: [{ translateX: slideAnim }], zIndex: 2 }]}
      >
        <Text style={styles.menuTitle}>Menu</Text>

        <Button
          style={styles.menuItem}
          onPress={() => navigation.navigate("Profile")}
          title="👤  Profile"
          styleText={styles.menuItemText}
        />

        <Button
          style={styles.menuItem}
          onPress={() => {}}
          title="⚙️  Settings"
          styleText={styles.menuItemText}
        />

        <Button
          style={styles.menuItem}
          onPress={() => {}}
          title="🏆  Leaderboard"
          styleText={styles.menuItemText}
        />

      </Animated.View>

      <Text style={styles.title}>Quiz & Trivia App!</Text>

      <Button
        title="Start Quiz"
        onPress={() => navigation.navigate("Quiz")}
        style={styles.startButton}
        styleText={styles.buttonText}
      />
    </View>
  );
}