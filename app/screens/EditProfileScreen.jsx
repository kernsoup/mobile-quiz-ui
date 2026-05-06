import Button from "@/components/Button";
import { LanguageContext } from "@/components/LanguageContext";
import { validateProfile } from "@/components/validation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useContext, useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/EditProfile.style.js";


export default function EditProfileScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");
  const { t } = useContext(LanguageContext)

  useEffect(() => {
    const loadData = async () => {
      const savedName = await AsyncStorage.getItem("name");
      const savedEmail = await AsyncStorage.getItem("email");

      if (savedName) setName(savedName);
      if (savedEmail) setEmail(savedEmail);
    };

    loadData();
  }, []);

  const validate = () => {
    if (name.trim().length < 2) {
      return t("nameError");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return t("emailError");
    }

    return "";
  };

  const handleSave = async () => {
  const result = validateProfile(name, email);

  if (result) {
    const message =
      result.error === "NAME_ERROR"
        ? t("nameError")
        : t("emailError");

    setError(message);
    return;
  }

  await AsyncStorage.setItem("name", name);
  await AsyncStorage.setItem("email", email);

  navigation.navigate("Profile");
};

  return (
    <View style={styles.container}>
      <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    >
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
      <Text style={styles.title}>{t("editProfile")}</Text>

      <TextInput
        placeholder={t("namePlaceholder")}
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder={t("emailPlaceholder")}
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />

      {/* ❗ Error message */}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Button style={styles.button} onPress={handleSave} styleText={styles.buttonText} title={t("save")} >
      </Button>
    </View>
  );
}