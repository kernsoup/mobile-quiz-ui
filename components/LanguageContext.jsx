import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const LanguageContext = createContext();

const translations = {
  en: {
    startQuiz: "Start Quiz",
    appName: "Quiz & Trivia App!",
    score: "Your score",
    playAgain: "Play Again",
    menuName: "Menu",
    profileName: "👤  Profile",
    settingsName: "⚙️  Settings",
    leaderboardName: "🏆  Leaderboard",
    statLabelQuiz: "Quizzes",
    statLabelCorrect: "Correct",
    statLabelPoints: "Points",
    editProfile: "Edit Profile",
    namePlaceholder: "Enter your name",
    emailPlaceholder: "Enter your email",
    save: "Save",
    nameError: "Name must be at least 2 characters",
    emailError: "Invalid email address",
    darkMode: "Dark Mode",
    language: "Language"
  },

  ru: {
  startQuiz: "Начать викторину",
  appName: "Викторины!",
  score: "Ваш результат",
  playAgain: "Играть снова",
  menuName: "Меню",
  profileName: "👤 Профиль",
  settingsName: "⚙️ Настройки",
  leaderboardName: "🏆 Таблица лидеров",
  statLabelQuiz: "Викторины",
  statLabelCorrect: "Правильно",
  statLabelPoints: "Очки",
  editProfile: "Редактировать профиль",
  namePlaceholder: "Введите имя",
  emailPlaceholder: "Введите почту",
  save: "Сохранить",
  nameError: "Имя должно содержать минимум 2 символа",
  emailError: "Неверный адрес электронной почты",
  darkMode: "Тёмный режим",
  language: "Язык"
  },

  fi: {
    startQuiz: "Aloita tietovisa",
    appName: "Tietovisat!",
    score: "Pisteesi",
    playAgain: "Pelaa uudelleen",
    menuName: "Valikko",
    profileName: "👤 Profiili",
    settingsName: "⚙️ Asetukset",
    leaderboardName: "🏆 Tulostaulukko",
    statLabelQuiz: "Visat",
    statLabelCorrect: "Oikein",
    statLabelPoints: "Pisteet",
    editProfile: "Muokkaa profiilia",
    namePlaceholder: "Syötä nimesi",
    emailPlaceholder: "Syötä sähköpostisi",
    save: "Tallenna",
    nameError: "Nimen on oltava vähintään 2 merkkiä",
    emailError: "Virheellinen sähköpostiosoite",
    darkMode: "Tumma tila",
    language: "Kieli"
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const loadLang = async () => {
      const saved = await AsyncStorage.getItem("language");
      if (saved) setLanguage(saved);
    };
    loadLang();
  }, []);

  const changeLanguage = async (lang) => {
    setLanguage(lang);
    await AsyncStorage.setItem("language", lang);
  };

  const t = (key) => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}