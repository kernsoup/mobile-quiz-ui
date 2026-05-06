import Button from "@/components/Button";
import { LanguageContext } from "@/components/LanguageContext";
import React, { useContext, useState } from "react";
import { Image, Text, View } from "react-native";
import styles from "../../assets/styles/Quiz.style.js";
import questions from "../data/questions";


export default function QuizScreen({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const { language, t } = useContext(LanguageContext);

  const handleAnswer = (option) => {
    const isCorrect = option === questions[language][currentQuestion].answer;
    const newScore = isCorrect ? score + 1 : score;

    const next = currentQuestion + 1;

    if (next < questions[language].length) {
      setScore(newScore);
      setCurrentQuestion(next);
    } else {
      navigation.navigate("Result", { score: newScore });
    }
    console.log(questions[language][currentQuestion].image);
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>
        <Text style={styles.question}>
          {questions[language][currentQuestion].question}
        </Text>

        <Image
          source={questions[language][currentQuestion].image}
          style={styles.image}
        />
      </View>

      <View style={styles.grid}>
        {questions[language][currentQuestion].options.map((option, index) => (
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