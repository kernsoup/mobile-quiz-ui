import React, { useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import questions from "../data/questions";
import Button from "@/components/Button";
import styles from "../../assets/styles/Quiz.style.js"


export default function QuizScreen({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    const isCorrect = option === questions[currentQuestion].answer;
    const newScore = isCorrect ? score + 1 : score;

    const next = currentQuestion + 1;

    if (next < questions.length) {
      setScore(newScore);
      setCurrentQuestion(next);
    } else {
      navigation.navigate("Result", { score: newScore });
    }
    console.log(questions[currentQuestion].image);
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.question}>
          {questions[currentQuestion].question}
        </Text>

        <Image
          source={questions[currentQuestion].image}
          style={styles.image}
        />
      </View>

      <View style={styles.grid}>
        {questions[currentQuestion].options.map((option, index) => (
        <Button
          key={index}
          style={styles.option}
          styleText={styles.optionText}
          onPress={() => handleAnswer(option)}
          title={option}
        />
      ))}
      </View>
    </View>
  );
}