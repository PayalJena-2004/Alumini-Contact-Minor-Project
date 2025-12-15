// questions.js

const questions = [
  {
    id: 1,
    question: "If 5x + 3 = 23, what is the value of x?",
    options: ["2", "4", "5", "6"],
    answer: 1 // "4" is the second option → index 1
  },
  {
    id: 2,
    question: "Find the next number in the series: 2, 6, 12, 20, ?",
    options: ["28", "30", "32", "36"],
    answer: 1 // "30" → index 1
  },
  {
    id: 3,
    question: "A train travels 120 km in 2 hours. What is its speed?",
    options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
    answer: 1 // "60 km/h" → index 1
  },
  {
    id: 4,
    question: "Choose the word that is most similar to 'Trustworthy'.",
    options: ["Reliable", "Clever", "Brave", "Quick"],
    answer: 0 // "Reliable" → index 0
  },
  {
    id: 5,
    question: "If a book costs $50 after a 20% discount, what was the original price?",
    options: ["60", "62.5", "65", "70"],
    answer: 1 // "62.5" → index 1
  },
  {
    id: 6,
    question: "What is the sum of the angles in a triangle?",
    options: ["90°", "180°", "270°", "360°"],
    answer: 1 // "180°" → index 1
  },
  {
    id: 7,
    question: "If a:b = 2:3 and b:c = 4:5, then a:c = ?",
    options: ["8:15", "4:5", "2:5", "3:10"],
    answer: 0 // "8:15" → index 0
  },
  {
    id: 8,
    question: "Which of the following is a prime number?",
    options: ["15", "21", "29", "35"],
    answer: 2 // "29" → index 2
  },
  {
    id: 9,
    question: "A man walks 3 km north and then 4 km east. How far is he from starting point?",
    options: ["5 km", "6 km", "7 km", "10 km"],
    answer: 0 // "5 km" → index 0
  },
  {
    id: 10,
    question: "If x² - 9 = 0, what are the possible values of x?",
    options: ["3", "-3", "3 and -3", "0"],
    answer: 2 // "3 and -3" → index 2
  }
];

module.exports = questions;
