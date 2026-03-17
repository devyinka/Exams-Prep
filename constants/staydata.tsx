import { Target, Award, BookOpen, Brain } from "lucide-react-native";
export const EXAMS = [
  {
    id: "jamb",
    name: "JAMB UTME",
    desc: "University entrance beast mode",
    subjects: "English · Maths · Physics · Chemistry",
    badge: "🔥 MOST POPULAR",
    colors: ["#f97316", "#ef4444", "#ec4899"] as const,
    icon: <Target size={28} color="#fff" strokeWidth={3} />,
    stats: [
      { v: "1000+", l: "Questions" },
      { v: "25K+", l: "Students" },
      { v: "95%", l: "Pass Rate" },
    ],
    big: true,
    disabled: false,
  },
  {
    id: "waec",
    name: "WAEC SSCE",
    desc: "Senior secondary powerhouse",
    subjects: "All core subjects covered",
    badge: "⚡ CBT READY",
    colors: ["#3b82f6", "#7c3aed"] as const,
    icon: <Award size={28} color="#fff" strokeWidth={3} />,
    stats: [
      { v: "1500+", l: "Questions" },
      { v: "30K+", l: "Students" },
    ],
    big: false,
    disabled: false,
  },
  {
    id: "neco",
    name: "NECO SSCE",
    desc: "National Examinations Council",
    subjects: "All core subjects covered",
    badge: "🎯 HOT",
    colors: ["#22c55e", "#059669"] as const,
    icon: <BookOpen size={28} color="#fff" strokeWidth={3} />,
    stats: [
      { v: "800+", l: "Questions" },
      { v: "15K+", l: "Students" },
    ],
    big: false,
    disabled: false,
  },
  {
    id: "post-utme",
    name: "POST-UTME",
    desc: "Launching next month",
    subjects: "University specific drills",
    badge: "💪 COMING SOON",
    colors: ["#ec4899", "#f43f5e"] as const,
    icon: <Brain size={28} color="#fff" strokeWidth={3} />,
    stats: [],
    big: false,
    disabled: true,
  },
];

export const FEATURES = [
  {
    icon: "⚡",
    title: "CBT Simulation",
    desc: "Exact exam interface so nothing surprises you on test day.",
    color: "#f97316",
  },
  {
    icon: "📊",
    title: "Smart Analytics",
    desc: "Track weak topics and watch your score climb daily.",
    color: "#3b82f6",
  },
  {
    icon: "🏆",
    title: "Leaderboards",
    desc: "Compete with 50K+ students across Nigeria.",
    color: "#22c55e",
  },
  {
    icon: "📱",
    title: "Offline Mode",
    desc: "Practice anywhere — no data needed.",
    color: "#a855f7",
  },
  {
    icon: "🎯",
    title: "Topic Drills",
    desc: "Laser-focus on exactly what JAMB loves to ask.",
    color: "#ec4899",
  },
  {
    icon: "💬",
    title: "AI Explanations",
    desc: "Instant detailed explanation for every question.",
    color: "#f59e0b",
  },
];

export const STEPS = [
  {
    num: "01",
    emoji: "📝",
    title: "Create Account",
    desc: "Sign up free in 2 minutes. No credit card required.",
    colors: ["#f97316", "#ef4444"] as const,
  },
  {
    num: "02",
    emoji: "🎯",
    title: "Pick Your Exam",
    desc: "Choose JAMB, WAEC or NECO and dive in instantly.",
    colors: ["#3b82f6", "#7c3aed"] as const,
  },
  {
    num: "03",
    emoji: "⚡",
    title: "Practice Daily",
    desc: "Answer questions, get AI explanations, track your progress.",
    colors: ["#22c55e", "#059669"] as const,
  },
  {
    num: "04",
    emoji: "🏆",
    title: "Crush the Exam",
    desc: "Walk in confident. Walk out with your dream score.",
    colors: ["#ec4899", "#f43f5e"] as const,
  },
];

export const REVIEWS = [
  {
    name: "Chidi O.",
    score: "JAMB 312",
    text: "PrepNG is the reason I scored 312. The CBT simulation was exactly like the real thing! I practised every day for 3 months.",
    stars: 5,
    colors: ["#f97316", "#ef4444"] as const,
  },
  {
    name: "Amaka B.",
    score: "WAEC A1×9",
    text: "I used PrepNG for 3 months and got A1 in all 9 subjects. The AI explanations are 🔥 No cap, this app changes lives.",
    stars: 5,
    colors: ["#3b82f6", "#7c3aed"] as const,
  },
  {
    name: "Tunde A.",
    score: "NECO B2×8",
    text: "The topic drills saved me. I finally understood topics I had been confused about for years. Highly recommend!",
    stars: 5,
    colors: ["#22c55e", "#059669"] as const,
  },
];
