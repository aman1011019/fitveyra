// Real FitVeyra schematic joint keyframes (adapted from apps/mobile/src/lib/motions.ts).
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
    note: "Demo response · Real app personalizes from your profile & history.",
  },
  {
    id: "beginner",
    question: "Suggest a beginner workout.",
    role: "Fitness Coach",
    response:
      "Try 3 sessions this week with zero equipment: 2 sets each of wall push-ups, chair or bodyweight squats, glute bridges, and 20-second holds. Rest 45–60 seconds between sets and stop immediately if anything feels sharp or painful.",
    note: "Demo response · Real app respects your limitations & rest pace.",
  },
  {
    id: "consistency",
    question: "Help me improve consistency.",
    role: "Motivation",
    response:
      "Pick a repeatable anchor—like right after morning tea or before dinner—and aim for one 10-minute session instead of perfection. FitVeyra tracks your Mon–Sun calendar and rewards 3+ workout days with weekly consistency progress.",
    note: "Demo response · Streaks reflect saved workout days only.",
  },
  {
    id: "nutrition",
    question: "How can I improve my nutrition?",
    role: "Nutrition",
    response:
      "Focus on balanced plates you can actually sustain: pair protein (eggs, dal, paneer, curd, or chicken) with complex carbs (roti, rice, oats) and fiber, and log water steadily toward your daily goal. Every food estimate stays editable before you save.",
    note: "Demo response · Camera estimates in the app are always user-reviewed.",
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
  "Application lag",
  "App crash",
  "Google sign-in",
  "Email sign-in",
  "Password reset",
  "Camera tracking",
  "Video call",
  "Workout tracking",
  "Nutrition scanner",
  "Water intake",
  "Community",
  "Notifications",
  "UI and design",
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
  "Profile",
  "Other",
] as const;

export const SEVERITY_LEVELS = [
  "Minor",
  "Moderate",
  "Major",
  "Critical",
] as const;

export const FEATURE_ITEMS = [
  {
    id: "workouts",
    eyebrow: "TRAINING ENGINE",
    title: "Personalized Workouts",
    summary:
      "Equipment-free routines tailored to your experience level, schedule, and comfort—ready to run offline with step-by-step form cues.",
    points: [
      "Daily recommendations matched to your pace and limitations",
      "Animated schematic exercise demonstrations with replay & speed controls",
      "Live workout timer, repetitions, sets, and rest guidance",
      "Persistent offline session drafts and saved workout history",
    ],
    screenshot: "/assets/screens/workout.png",
    alt: "FitVeyra Movement library screen showing guided bodyweight exercises and search filters",
    badge: "Offline-ready",
    layout: "media-right" as const,
  },
  {
    id: "coach",
    eyebrow: "GUIDED COACHING",
    title: "Coach",
    summary:
      "One calm conversation covering training plans, nutrition choices, motivation, and weekly progress—routed across specialized coaching roles.",
    points: [
      "Personalized fitness guidance anchored to your profile",
      "Practical training recommendations for home or student budgets",
      "Nutrition assistance and habit-building ideas",
      "Progress insights paired with a health-safety review layer",
    ],
    screenshot: "/assets/screens/workout.png",
    alt: "FitVeyra guided workout and movement library screen",
    badge: "6-role routing",
    visualType: "coach-mock" as const,
    layout: "media-left" as const,
  },
  {
    id: "nutrition",
    eyebrow: "NUTRITION & HYDRATION",
    title: "Smart Nutrition",
    summary:
      "Simple, judgment-free meal logging with camera food estimates you always review and edit before saving—plus everyday hydration tracking.",
    points: [
      "Food image scanning with transparent, editable estimates",
      "Estimated calories per meal and daily target progress",
      "Protein, carbohydrates, and fats tracked in clean macro rings",
      "Quick water intake tracking (+250 / +500 ml) and full meal diary",
    ],
    screenshot: "/assets/screens/scan.png",
    alt: "FitVeyra Nutrition screen displaying Today macro rings, meal logging, and Food diary tabs",
    badge: "Editable estimates",
    layout: "media-right" as const,
  },
  {
    id: "movement",
    eyebrow: "ON-DEVICE CAMERA",
    title: "Movement Tracking",
    summary:
      "Optional camera-assisted exercise tracking that stays private on your Android device—frames are processed locally and never uploaded.",
    points: [
      "Explicit consent gate before your camera ever turns on",
      "Repetition estimation for Squat, Pushup, Lunge, Plank, and Jumping Jacks",
      "On-device posture and tempo awareness cues",
      "Zero cloud video storage—frames remain on your phone",
    ],
    screenshot: "/assets/screens/pose.png",
    alt: "FitVeyra Movement tracking screen with privacy notice and exercise selector",
    badge: "On-device privacy",
    layout: "media-left" as const,
  },
  {
    id: "community",
    eyebrow: "SOCIAL FITNESS",
    title: "Community",
    summary:
      "Stay consistent with friends you trust. Connect via private invite codes or QR, join Duo or College groups, and climb capped leaderboards together.",
    points: [
      "Friend connections via personal invite codes and QR scanning",
      "Duo, small group, and college workout groups",
      "Shared daily challenges with server-validated points",
      "Friends, group, and community leaderboards with private health stats",
    ],
    screenshot: "/assets/screens/community.png",
    alt: "FitVeyra Community screen with Friends, Groups, Challenges, and Leaderboard tabs",
    badge: "Private by default",
    layout: "media-right" as const,
  },
  {
    id: "live",
    eyebrow: "LIVEKIT WORKOUT STUDIO",
    title: "Live Workout",
    summary:
      "Train together remotely with real-time video calls powered by LiveKit right inside FitVeyra Workout Studio—for Solo, Duo, Group, or College sessions.",
    points: [
      "LiveKit-powered audio & video workout rooms with adaptive quality",
      "Direct session invitations sent to connected friends",
      "Synchronized workout phases (Ready, Warm-up, Active, Rest, Complete)",
      "Camera and microphone controls designed for smooth remote sessions",
    ],
    screenshot: null,
    alt: "FitVeyra LiveKit-powered Live Workout Studio interface preview",
    badge: "LiveKit powered",
    visualType: "live-mock" as const,
    layout: "media-left" as const,
  },
  {
    id: "activity",
    eyebrow: "DAILY MOVEMENT",
    title: "Activity Tracking",
    summary:
      "Every walk counts. Track daily steps, estimated calories burned, and active minutes in one glanceable dashboard right from your Home rings.",
    points: [
      "Daily walking steps with native step sensor and manual walk logging",
      "Estimated calories burned from your movement and workouts",
      "Active minutes combined across walks and completed sessions",
      "Daily progress rings synced directly to the Home screen",
    ],
    screenshot: null,
    alt: "FitVeyra daily activity tracking rings preview",
    badge: "Daily rings",
    visualType: "activity-mock" as const,
    layout: "media-right" as const,
  },
  {
    id: "analytics",
    eyebrow: "MOMENTUM & HISTORY",
    title: "Progress Analytics",
    summary:
      "Honest summaries built strictly from your recorded sessions and meals—helping you spot real momentum instead of vanity scores.",
    points: [
      "Daily, weekly, and monthly activity breakdowns",
      "Saved workout history with Mon–Sun completion calendar",
      "Current and longest streak tracking",
      "Weekly consistency percentage compared against last week",
    ],
    screenshot: "/assets/screens/analytics.png",
    alt: "FitVeyra Progress analytics screen showing Today, This week, and This month breakdowns",
    badge: "Real records only",
    layout: "media-left" as const,
  },
];

export const SITE_CONFIG = {
  apkUrl: (
    import.meta.env.VITE_FITVEYRA_APK_URL ??
    "https://github.com/aman1011019/fitveyra/raw/refs/heads/apk/FitVeyra.apk"
  ).trim(),
  appVersion: (import.meta.env.VITE_FITVEYRA_APP_VERSION ?? "1.0.0").trim() || "1.0.0",
  supportEmail: (import.meta.env.VITE_FITVEYRA_SUPPORT_EMAIL ?? "").trim(),
};
