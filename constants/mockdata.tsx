import { Target, Award, BookOpen, Brain } from "lucide-react-native";
export const QUESTION_BANK = {
  jamb: {
    english: [
      {
        id: 1,
        question:
          "Choose the word that best completes the sentence: The principal was _____ by the student's rude behavior.",
        options: ["appalled", "appealed", "applied", "appointed"],
        correct: 0,
      },
      {
        id: 2,
        question: "Identify the correct sentence:",
        options: [
          "Neither the students nor the teacher were present",
          "Neither the students nor the teacher was present",
          "Neither the student nor the teachers was present",
          "Neither the students or the teacher were present",
        ],
        correct: 1,
      },
      {
        id: 3,
        question:
          "Choose the option opposite in meaning to the word in italics: The witness gave an *ambiguous* statement.",
        options: ["clear", "confusing", "lengthy", "brief"],
        correct: 0,
      },
      {
        id: 4,
        question: "Fill in the gap: If I _____ you, I would accept the offer.",
        options: ["am", "was", "were", "be"],
        correct: 2,
      },
      {
        id: 5,
        question:
          "Choose the word with the same consonant sound as 'pleasure':",
        options: ["pressure", "measure", "session", "vision"],
        correct: 3,
      },
    ],
    mathematics: [
      {
        id: 1,
        question: "Simplify: 3(2x - 5) + 2(x + 3)",
        options: ["8x - 9", "8x - 3", "5x - 9", "8x + 9"],
        correct: 0,
      },
      {
        id: 2,
        question: "If y = 3x² - 2x + 1, find dy/dx",
        options: ["6x - 2", "3x - 2", "6x + 2", "3x + 1"],
        correct: 0,
      },
      {
        id: 3,
        question:
          "The probability of getting a head when a fair coin is tossed is:",
        options: ["1", "1/2", "1/4", "2"],
        correct: 1,
      },
      {
        id: 4,
        question: "What is 25% of 80?",
        options: ["15", "20", "25", "30"],
        correct: 1,
      },
      {
        id: 5,
        question: "Solve for x: 2x + 5 = 13",
        options: ["2", "3", "4", "5"],
        correct: 2,
      },
    ],
  },
  waec: {
    english: [
      {
        id: 1,
        question:
          "Choose the correct interpretation: 'To pull someone's leg' means to:",
        options: [
          "hurt someone",
          "tease someone",
          "help someone walk",
          "trip someone",
        ],
        correct: 1,
      },
      {
        id: 2,
        question:
          "Select the option with the correct punctuation: The teacher said",
        options: [
          '"come here immediately."',
          "come here immediately",
          '"Come here immediately".',
          '"Come here immediately."',
        ],
        correct: 3,
      },
      {
        id: 3,
        question: "Choose the word that is similar in meaning to 'diligent':",
        options: ["lazy", "hardworking", "intelligent", "careful"],
        correct: 1,
      },
      {
        id: 4,
        question:
          "Identify the part of speech of the underlined word: She runs *quickly*.",
        options: ["adjective", "adverb", "noun", "verb"],
        correct: 1,
      },
      {
        id: 5,
        question: "Choose the correctly spelled word:",
        options: ["occurance", "occurrence", "occurence", "occurrense"],
        correct: 1,
      },
    ],
    mathematics: [
      {
        id: 1,
        question: "Calculate: 15% of ₦200",
        options: ["₦20", "₦25", "₦30", "₦35"],
        correct: 2,
      },
      {
        id: 2,
        question: "Find the value of x: x/4 = 12",
        options: ["3", "8", "16", "48"],
        correct: 3,
      },
      {
        id: 3,
        question: "The sum of angles in a triangle is:",
        options: ["90°", "180°", "270°", "360°"],
        correct: 1,
      },
      {
        id: 4,
        question: "If a = 2 and b = 3, what is a² + b²?",
        options: ["5", "13", "25", "36"],
        correct: 1,
      },
      {
        id: 5,
        question: "Round 45.678 to 2 decimal places:",
        options: ["45.67", "45.68", "45.70", "46.00"],
        correct: 1,
      },
    ],
  },
};

export const services = [
  {
    id: "jamb",
    name: "JAMB UTME",
    description: "Crush your university entrance exam",
    icon: Target,
    color: "from-orange-500 to-red-500",
    accentColor: "orange",
    subjects: "English, Math, Physics, Chemistry",
    questions: "1000+",
    badge: "🔥 TRENDING",
    students: "25K+",
    passRate: "95%",
  },
  {
    id: "waec",
    name: "WAEC SSCE",
    description: "Ace your senior school certificate",
    icon: Award,
    color: "from-blue-500 to-purple-600",
    accentColor: "blue",
    subjects: "All 9 core subjects",
    questions: "1500+",
    badge: "⚡ CBT READY",
    students: "30K+",
    passRate: "92%",
  },
  {
    id: "neco",
    name: "NECO SSCE",
    description: "Master your national exam",
    icon: BookOpen,
    color: "from-green-500 to-emerald-600",
    accentColor: "green",
    subjects: "Complete syllabus",
    questions: "800+",
    badge: "🎯 HOT",
    students: "15K+",
    passRate: "89%",
  },
  {
    id: "post-utme",
    name: "POST-UTME",
    description: "University screening made easy",
    icon: Brain,
    color: "from-pink-500 to-rose-600",
    accentColor: "pink",
    subjects: "Top 50 universities",
    questions: "500+",
    badge: "💪 SOON",
    students: "New",
    passRate: "New",
  },
];

export const testimonials = [
  "Adewale scored 315 in JAMB! 🎉",
  "Chioma aced WAEC with 8 A's! ⭐",
  "Ibrahim passed POST-UTME first try! 💪",
  "Fatima joined UI with PrepNG! 🔥",
  "Tunde got into UNILAG! 🎯",
  "Blessing crushed NECO! ✨",
];
