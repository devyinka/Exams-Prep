const tintColorLight = "#2f95dc";
const tintColorDark = "#fff";

export default {
  light: {
    text: "#000",
    background: "#fff",
    tint: tintColorLight,
    tabIconDefault: "#ccc",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#fff",
    background: "#000",
    tint: tintColorDark,
    tabIconDefault: "#ccc",
    tabIconSelected: tintColorDark,
  },
};

// New color scheme for the app
export const C = {
  green: "#2dd4bf",
  amber: "#ffb800",
  blue: "#3b82f6",
  bg: "#061c24",
  card: "#0d2535",
  card2: "#0f2d40",
  border: "#1e3a4a",
  sub: "#0d2535",
  text: "#f8fafc",
  muted: "#94a3b8",
};

// Global styles
export const G = `
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 56px rgba(0,255,135,.5), 0 20px 60px rgba(0,0,0,.5); }
    50% { box-shadow: 0 0 80px rgba(0,255,135,.7), 0 20px 60px rgba(0,0,0,.5); }
  }
  .screen { font-family: 'DM Sans', sans-serif; }
  .fu { animation: fadeInUp 0.6s ease-out; }
  .fu1 { animation: fadeInUp 0.6s ease-out 0.1s both; }
  .fu2 { animation: fadeInUp 0.6s ease-out 0.2s both; }
  .fu3 { animation: fadeInUp 0.6s ease-out 0.3s both; }
  .si { animation: scaleIn 0.5s ease-out; }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
  .btn { border: none; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-g { background: ${C.green}; color: #000; }
  .btn-g:hover { background: #00e67a; }
  .btn-o { background: transparent; color: ${C.text}; border: 1px solid ${C.border}; }
  .btn-o:hover { background: ${C.card2}; }
  .btn-ghost { background: none; border: none; color: ${C.muted}; cursor: pointer; }
  .btn-ghost:hover { color: ${C.text}; }
  .glow { animation: glow 2.5s ease infinite; }
  .inp { width: 100%; padding: 14px 16px; border: 1px solid ${C.border}; border-radius: 10px; font-size: 15px; outline: none; transition: border-color 0.2s; }
  .inp:focus { border-color: ${C.green}; }
  .tag { display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  .t-g { background: rgba(0,255,135,.1); color: ${C.green}; }
`;

// Onboarding data
export const ONBOARD = [
  {
    tag: "Exam Practice",
    tagC: "t-g",
    icon: "book",
    h: "Master JAMB &\nWAEC with\nSmart Practice",
    body: "Take realistic exams with adaptive difficulty. Get instant feedback and detailed explanations for every question.",
    accent: C.green,
  },
  {
    tag: "AI Tutor",
    tagC: "t-g",
    icon: "brain",
    h: "Learn with\nPersonal AI\nTutors",
    body: "Get 24/7 help from AI tutors that understand your learning style. Ask questions, get explanations, and practice with personalized exercises.",
    accent: C.amber,
  },
  {
    tag: "Live Sessions",
    tagC: "t-g",
    icon: "users",
    h: "Join Live\nStudy Sessions\nwith Experts",
    body: "Connect with top tutors in real-time. Attend group sessions, get your questions answered, and learn from the best.",
    accent: C.blue,
  },
];

// Tutors data
export const TUTORS = [
  {
    name: "Dr. Adebayo Johnson",
    subj: "Mathematics",
    price: 2500,
    online: true,
  },
  { name: "Mrs. Fatima Ibrahim", subj: "English", price: 2000, online: false },
  { name: "Mr. Chukwuemeka Nwosu", subj: "Physics", price: 3000, online: true },
];
