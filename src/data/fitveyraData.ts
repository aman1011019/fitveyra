// Real FitVeyra schematic joint keyframes (from apps/mobile/src/lib/motions.ts).
// Presentation geometry only — not live camera pose inference.
export type Pose = [number, number][];

const stand: Pose = [
  [100, 28], [100, 52], [100, 110],
  [77, 78], [70, 105], [123, 78], [130, 105],
  [85, 145], [80, 181], [115, 145], [120, 181],
];

const squat: Pose = [
  [112, 61], [109, 85], [82, 133],
  [133, 88], [154, 85], [137, 95], [156, 92],
  [122, 140], [119, 181], [92, 148], [80, 181],
];

const marchA: Pose = stand.map((p) => [p[0], p[1]]);
marchA[7] = [122, 112];
marchA[8] = [122, 150];
marchA[3] = [75, 70];
marchA[4] = [88, 54];

const marchB: Pose = stand.map((p) => [p[0], p[1]]);
marchB[9] = [78, 112];
marchB[10] = [78, 150];
marchB[5] = [125, 70];
marchB[6] = [112, 54];

const wall: Pose = [
  [68, 46], [80, 65], [105, 118],
  [124, 69], [165, 76], [123, 78], [165, 85],
  [118, 149], [131, 181], [129, 150], [141, 181],
];

const wallLow: Pose = [
  [126, 54], [132, 74], [130, 122],
  [145, 96], [165, 76], [144, 104], [165, 85],
  [131, 151], [131, 181], [141, 151], [141, 181],
];

const bridgeDown: Pose = [
  [35, 169], [53, 173], [104, 175],
  [69, 178], [86, 181], [70, 181], [88, 184],
  [134, 139], [161, 181], [144, 143], [171, 181],
];

const bridgeUp: Pose = [
  [35, 169], [53, 173], [102, 135],
  [69, 178], [86, 181], [70, 181], [88, 184],
  [138, 141], [161, 181], [145, 145], [171, 181],
];

export const STICK_EDGES: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [3, 4], [1, 5],
  [5, 6], [2, 7], [7, 8], [2, 9], [9, 10],
];

export type DemoExercise = {
  id: "march" | "wall-pushup" | "squat" | "bridge";
  name: string;
  muscles: string;
  reps: number;
  sets: number;
  restSeconds: number;
  cue: string;
  frames: Pose[];
  wall?: boolean;
};

export const DEMO_EXERCISES: DemoExercise[] = [
  {
    id: "march",
    name: "Standing march",
    muscles: "Cardio · Full body · warm-up",
    reps: 12,
    sets: 2,
    restSeconds: 30,
    cue: "Alternate knees at a comfortable height.",
    frames: [stand, marchA, stand, marchB, stand],
  },
  {
    id: "wall-pushup",
    name: "Wall push-up",
    muscles: "Chest · Shoulders · Arms",
    reps: 8,
    sets: 2,
    restSeconds: 45,
    cue: "Keep your trunk aligned. Bend and extend your elbows.",
    frames: [wall, wallLow, wall],
    wall: true,
  },
  {
    id: "squat",
    name: "Bodyweight squat",
    muscles: "Legs · Glutes · Core",
    reps: 10,
    sets: 2,
    restSeconds: 45,
    cue: "Sit back and bend your knees, then stand tall.",
    frames: [stand, squat, stand],
  },
  {
    id: "bridge",
    name: "Glute bridge",
    muscles: "Glutes · Hamstrings · Core",
    reps: 10,
    sets: 2,
    restSeconds: 45,
    cue: "Lift your hips gently; keep your shoulders supported.",
    frames: [bridgeDown, bridgeUp, bridgeDown],
  },
];

export type ProductScreenItem = {
  id: "home" | "workout" | "coach" | "scan" | "community" | "progress";
  label: string;
  eyebrow: string;
  title: string;
  caption: string;
  screenshot: string;
  alt: string;
  highlights: string[];
};

export const PRODUCT_SCREENS: ProductScreenItem[] = [
  {
    id: "home",
    label: "Home",
    eyebrow: "Daily Command",
    title: "Your routine at a single glance.",
    caption:
      "Start today's personalized session in one tap, check your week's consistency, and jump straight into Coach or Community.",
    screenshot: "/assets/screens/home.png",
    alt: "FitVeyra Android Home screen showing Today's Movement, Start today's session button, and Your week metrics",
    highlights: ["5-move daily session", "Weekly active days", "Bottom tab navigation"],
  },
  {
    id: "workout",
    label: "Workout",
    eyebrow: "Movement Library",
    title: "Equipment-free moves with clear cues.",
    caption:
      "Search 14+ bodyweight exercises, filter by difficulty or focus area, and follow step-by-step posture tips even when offline.",
    screenshot: "/assets/screens/workout.png",
    alt: "FitVeyra Movement library screen with guided workout launcher, search box, and category chips",
    highlights: ["Strength, Core, Cardio, Mobility", "Difficulty levels", "Offline access"],
  },
  {
    id: "coach",
    label: "Coach",
    eyebrow: "Multi-Role Guidance",
    title: "Calm answers across training and food.",
    caption:
      "Route questions automatically across Fitness Coach, Nutrition, Motivation, Analytics, and a built-in safety reviewer.",
    screenshot: "/assets/screens/coach.png",
    alt: "FitVeyra Coach screen with role selector pills and suggested training questions",
    highlights: ["Auto specialist routing", "Quick starter prompts", "Safety-reviewed answers"],
  },
  {
    id: "scan",
    label: "Scan",
    eyebrow: "Nutrition & Water",
    title: "Meals and hydration, never rigid.",
    caption:
      "Log food by camera or quick search with transparent estimates you always control, alongside daily macro rings and water intake.",
    screenshot: "/assets/screens/scan.png",
    alt: "FitVeyra Nutrition screen displaying Today macro rings, Scan & log, and Food diary tabs",
    highlights: ["Calories & macro rings", "Editable food estimates", "Food diary history"],
  },
  {
    id: "community",
    label: "Community",
    eyebrow: "Social Accountability",
    title: "Grow stronger with people you invite.",
    caption:
      "Connect through private friend codes or QR scans, join Duo or College groups, check in on daily challenges, and keep private stats private.",
    screenshot: "/assets/screens/community.png",
    alt: "FitVeyra Community screen with Friends, Groups, Challenges, and Leaderboard tabs",
    highlights: ["QR & friend invite codes", "Duo & group challenges", "Friends leaderboards"],
  },
  {
    id: "progress",
    label: "Progress",
    eyebrow: "Honest Analytics",
    title: "Built strictly from your real logs.",
    caption:
      "Review Today, This week, and This month across sessions, active minutes, average calories, and synced points—with zero inflated numbers.",
    screenshot: "/assets/screens/analytics.png",
    alt: "FitVeyra Progress analytics screen showing sessions, time moving, average calories, and points",
    highlights: ["Local + synced records", "Streak & consistency tracking", "Daily, weekly, monthly views"],
  },
];

export type CoachPrompt = {
  id: string;
  question: string;
  role: string;
  response: string;
  note: string;
};

export const COACH_PROMPTS: CoachPrompt[] = [
  {
    id: "today",
    question: "What should I train today?",
    role: "Fitness Coach",
    response:
      "Start with a 5-move bodyweight flow (~11 min): Standing march to warm up, Wall push-ups (2×8), Bodyweight squats (2×10), Glute bridges (2×10), and a Standing calf stretch. Keep reps controlled and pause whenever you need.",
    note: "Simulated demo response · Real app personalizes from your profile & history.",
  },
  {
    id: "beginner",
    question: "Suggest a beginner workout.",
    role: "Fitness Coach",
    response:
      "Try 3 sessions this week with zero equipment: 2 sets each of wall push-ups, chair or bodyweight squats, glute bridges, and 20-second holds. Rest 45–60 seconds between sets and stop if anything feels sharp or painful.",
    note: "Simulated demo response · Real app respects your limitations & rest pace.",
  },
  {
    id: "consistency",
    question: "Help me improve consistency.",
    role: "Motivation",
    response:
      "Anchor a short 10-minute session to an existing daily habit—like right after morning tea—instead of aiming for perfection. FitVeyra tracks your Mon–Sun calendar and rewards steady active days.",
    note: "Simulated demo response · Streaks reflect saved workout days only.",
  },
  {
    id: "nutrition",
    question: "How can I improve my nutrition?",
    role: "Nutrition",
    response:
      "Build simple balanced plates: pair protein (eggs, dal, paneer, curd, or chicken) with whole carbs (roti, rice, oats) and fiber, and log water steadily. Every food estimate stays editable before you save.",
    note: "Simulated demo response · Camera estimates in the app are always user-reviewed.",
  },
];

export type DemoGroup = {
  id: string;
  name: string;
  type: "Duo" | "Small Group" | "College";
  challenge: string;
  progressPct: number;
  members: { name: string; role: string; streak: number; workouts: number }[];
};

export const DEMO_FRIENDS = [
  { id: "f1", name: "Aarav M.", initials: "AM", status: "Active today", streak: 6, points: 145 },
  { id: "f2", name: "Priya S.", initials: "PS", status: "4 workouts this week", streak: 9, points: 180 },
  { id: "f3", name: "Rohan K.", initials: "RK", status: "Challenge partner", streak: 4, points: 120 },
];

export const DEMO_GROUPS: DemoGroup[] = [
  {
    id: "g1",
    name: "Morning Movers",
    type: "Small Group",
    challenge: "7-Day Consistency · 20 min / day",
    progressPct: 71,
    members: [
      { name: "Priya S.", role: "Captain", streak: 9, workouts: 5 },
      { name: "Aarav M.", role: "Member", streak: 6, workouts: 4 },
      { name: "You (Demo)", role: "Member", streak: 5, workouts: 4 },
      { name: "Rohan K.", role: "Member", streak: 4, workouts: 3 },
    ],
  },
  {
    id: "g2",
    name: "Hostel Strength Duo",
    type: "Duo",
    challenge: "No-Equipment Push & Squat Week",
    progressPct: 86,
    members: [
      { name: "You (Demo)", role: "Co-host", streak: 5, workouts: 4 },
      { name: "Aarav M.", role: "Partner", streak: 6, workouts: 5 },
    ],
  },
];

export const DEMO_WEEKLY_ACTIVITY = [
  { day: "Mon", minutes: 18, steps: 6420, done: true },
  { day: "Tue", minutes: 26, steps: 8140, done: true },
  { day: "Wed", minutes: 0, steps: 4890, done: false },
  { day: "Thu", minutes: 22, steps: 7650, done: true },
  { day: "Fri", minutes: 30, steps: 9320, done: true },
  { day: "Sat", minutes: 15, steps: 5840, done: true },
  { day: "Sun", minutes: 0, steps: 3200, done: false },
];

export const FEEDBACK_CATEGORIES = [
  "App performance",
  "Application crash",
  "Google sign-in",
  "Email authentication",
  "Password recovery",
  "Camera movement tracking",
  "Video calls",
  "Workout tracking",
  "Nutrition scanner",
  "Water tracking",
  "Community",
  "Notifications",
  "User interface",
  "Feature request",
  "Other",
] as const;

export const PERFORMANCE_RATINGS = [
  "Excellent",
  "Good",
  "Average",
  "Slow",
  "Very slow",
] as const;

export const AFFECTED_SCREENS = [
  "Home",
  "Workout",
  "Coach",
  "Scan",
  "Community",
  "Progress",
  "Profile",
  "Other",
] as const;

export const SEVERITY_LEVELS = [
  "Minor",
  "Moderate",
  "Major",
  "Critical",
] as const;

export const SITE_CONFIG = {
  apkUrl: (
    import.meta.env.VITE_FITVEYRA_APK_URL ??
    "https://github.com/aman1011019/fitveyra/raw/refs/heads/apk/FitVeyra.apk"
  ).trim(),
  appVersion: (import.meta.env.VITE_FITVEYRA_APP_VERSION ?? "1.0.0").trim() || "1.0.0",
  supportEmail: (import.meta.env.VITE_FITVEYRA_SUPPORT_EMAIL ?? "").trim(),
};
