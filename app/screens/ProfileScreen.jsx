import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Button from "@/components/Button";
import styles from "../../assets/styles/Profile.style.js"


export default function ProfileScreen() {

  const navigation = useNavigation();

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

      <Text style={styles.name}>Jane Doe</Text>
      <Text style={styles.email}>jane@example.com</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Quizzes</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Correct</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
      </View>

      <Button
              title="Edit Profile"
              onPress={() => {}}
              style={styles.button}
              styleText={styles.buttonText}
     />
    </View>
  );
}