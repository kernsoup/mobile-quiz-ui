import Button from "@/components/Button";
import { LanguageContext } from "@/components/LanguageContext";
import React, { useContext } from "react";
import { Image, Text, View } from "react-native";
import styles from "../../assets/styles/Result.style.js";


export default function ResultScreen({ route, navigation }) {

  const { score } = route.params;
  const { t } = useContext(LanguageContext);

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
      <Text style={styles.title}>{t("score")}</Text>
      <Text style={styles.score}>{score}</Text>

      <Button
        style={styles.button}
        styleText={styles.buttonText}
        onPress={() => navigation.navigate("Home")}
        title={t("playAgain")}
      />
    </View>
  );
}