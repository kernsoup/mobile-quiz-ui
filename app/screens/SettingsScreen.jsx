import { LanguageContext } from "@/components/LanguageContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ThemeContext } from "@react-navigation/native";
import { useContext, useEffect, useState } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/Settings.style.js";


export default function SettingsScreen({navigation}) {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);
  const { t } = useContext(LanguageContext);

  useEffect(() => {
    const loadSettings = async () => {
      const savedDark = await AsyncStorage.getItem("darkMode");
      const savedLang = await AsyncStorage.getItem("language");

      if (savedDark !== null) {
        setDarkMode(savedDark === "true");
      }

      if (savedLang) {
        setLanguage(savedLang);
      }

      setLoading(false);
    };

    loadSettings();
  }, []);

  const { changeLanguage } = useContext(LanguageContext);
  const { toggleDarkMode } = useContext(ThemeContext);

  console.log(darkMode);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#121212" : "#7C4DFF" }
      ]}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Home")}
      >
          <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>
      <Text style={[styles.title, { color: darkMode ? "#fff" : "#fff" }]}>
        {t("settingsName")}
      </Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: darkMode ? "#fff" : "#fff" }]}>
          {t("darkMode")}
        </Text>
        <Switch value={darkMode} onValueChange={() => {toggleDarkMode, setDarkMode(!darkMode)}} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>{t("language")}</Text>

      <View style={styles.radioOptions}>
        <TouchableOpacity
            style={styles.radioRow}
            onPress={() => {changeLanguage("en"), setLanguage("en")}}
        >
            <View style={styles.radioOuter}>
            {language === "en" && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioText}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.radioRow}
            onPress={() => {changeLanguage("ru"), setLanguage("ru")}}
        >
            <View style={styles.radioOuter}>
            {language === "ru" && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioText}>Русский</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.radioRow}
            onPress={() => {changeLanguage("fi"), setLanguage("fi")}}
        >
            <View style={styles.radioOuter}>
            {language === "fi" && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioText}>Suomi</Text>
        </TouchableOpacity>
        </View>
        </View>
    </View>
  );
}