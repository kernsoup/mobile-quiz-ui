import Button from "@/components/Button";
import { LanguageContext } from "@/components/LanguageContext.jsx";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { React, useContext, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import styles from "../../assets/styles/Profile.style.js";


export default function ProfileScreen() {

  const navigation = useNavigation();
  const [name, setName] = useState("User");
  const { t } = useContext(LanguageContext)
  const [email, setEmail] = useState("email@example.com");

  useEffect(() => {
    const loadData = async () => {
      const savedName = await AsyncStorage.getItem("name");
      const savedEmail = await AsyncStorage.getItem("email");

      if (savedName) setName(savedName);
      if (savedEmail) setEmail(savedEmail);
    };

    loadData();
  }, []);

  return (
    <View style={styles.container}>

        <Image
            source={require("../../assets/images/background-app.png")}
            style={{
                position: "absolute",
                width: "100%",
                height: "100%",
              }}
        />

        <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("Home")}
            >
            <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

      <Image
        source={require("../../assets/images/cat-avatar.png")}
        style={styles.avatar}
      />


      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>{t("statLabelQuiz")}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>{t("statLabelCorrect")}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>{t("statLabelPoints")}</Text>
        </View>
      </View>

      <Button
              title={t("editProfile")}
              onPress={() => navigation.navigate("EditProfile")}
              style={styles.button}
              styleText={styles.buttonText}
     />
    </View>
  );
}