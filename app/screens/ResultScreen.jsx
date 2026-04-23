import React from "react";
import { View, Text, Image } from "react-native";
import Button from "@/components/Button";
import styles from "../../assets/styles/Result.style.js"


export default function ResultScreen({ route, navigation }) {

  const { score } = route.params;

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
      <Text style={styles.title}>🏆 Your Score</Text>
      <Text style={styles.score}>{score}</Text>

      <Button
        style={styles.button}
        styleText={styles.buttonText}
        onPress={() => navigation.navigate("Home")}
        title={"Play Again"}
      />
    </View>
  );
}