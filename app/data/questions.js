const en = [
  {
    id: 1,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
    image: require("../../assets/images/red-planet.png")
  },
  {
    id: 2,
    question: "How many colors are in a rainbow?",
    options: ["Seven", "Ten", "Five", "Eight"],
    answer: "Seven",
    image: require("../../assets/images/rainbow.png")
  }
]

const ru = [
  {
    id: 1,
    question: "Какая планета называется красной?",
    options: ["Земля", "Марс", "Юпитер", "Венера"],
    answer: "Марс",
    image: require("../../assets/images/red-planet.png")
  },
  {
    id: 2,
    question: "Сколько цветов в радуге?",
    options: ["Семь", "Десять", "Пять", "Восемь"],
    answer: "Семь",
    image: require("../../assets/images/rainbow.png")
  }
]

const fi = [
  {
    id: 1,
    question: "Mikä planeetta tunnetaan punaisena planeettana?",
    options: ["Maa", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
    image: require("../../assets/images/red-planet.png")
  },
  {
    id: 2,
    question: "Kuinka monta väriä sateenkaaressa on?",
    options: ["Seitsemän", "Kymmenen", "Viisi", "Kahdeksan"],
    answer: "Seitsemän",
    image: require("../../assets/images/rainbow.png")
  }
]

export default {"en": en, "ru": ru, "fi": fi};