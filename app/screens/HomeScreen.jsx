import Button from "@/components/Button";
import { LanguageContext } from "@/components/LanguageContext";
import { ThemeContext } from "@/components/ThemeContext";
import { Image } from "expo-image";
import React, { useContext, useRef, useState } from "react";
import { Animated, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import styles from "../../assets/styles/Home.style.js";


export default function HomeScreen({ navigation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-250)).current;
  const { t } = useContext(LanguageContext);
  const { darkMode } = useContext(ThemeContext);
  const style = styles[String(darkMode)];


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

    <View style={style.container}>

      {menuOpen && (
        <TouchableWithoutFeedback onPress={toggleMenu}>
          <View style={style.overlay} />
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

      <TouchableOpacity style={style.menuButton} onPress={toggleMenu}>
        <Text style={style.menuText}>☰</Text>
      </TouchableOpacity>

      <Animated.View
        style={[style.menu, { transform: [{ translateX: slideAnim }], zIndex: 2 }]}
      >
        <Text style={style.menuTitle}>{t("menuName")}</Text>

        <Button
          style={style.menuItem}
          onPress={() => navigation.navigate("Profile")}
          title={t("profileName")}
          styleText={style.menuItemText}
        />

        <Button
          style={style.menuItem}
          onPress={() => navigation.navigate("Settings")}
          title={t("settingsName")}
          styleText={style.menuItemText}
        />

        <Button
          style={style.menuItem}
          onPress={() => {}}
          title={t("leaderboardName")}
          styleText={style.menuItemText}
        />

      </Animated.View>

      <Text style={style.title}>{t("appName")}</Text>

      <Button
        title={t("startQuiz")}
        onPress={() => navigation.navigate("Quiz")}
        style={style.startButton}
        styleText={style.buttonText}
      />
    </View>
  );
}