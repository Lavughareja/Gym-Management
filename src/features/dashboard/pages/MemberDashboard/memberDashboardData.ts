
export const DEFAULT_WORKOUTS = [{
  _id: "def_chest_1",
  name: "Bench Press",
  bodyPart: "Chest"
}, {
  _id: "def_chest_2",
  name: "Incline Dumbbell Press",
  bodyPart: "Chest"
}, {
  _id: "def_chest_3",
  name: "Cable Crossovers",
  bodyPart: "Chest"
}, {
  _id: "def_shoulder_1",
  name: "Shoulder Press",
  bodyPart: "Shoulder"
}, {
  _id: "def_shoulder_2",
  name: "Lateral Raises",
  bodyPart: "Shoulder"
}, {
  _id: "def_shoulder_3",
  name: "Front Raises",
  bodyPart: "Shoulder"
}, {
  _id: "def_legs_1",
  name: "Squats",
  bodyPart: "Legs"
}, {
  _id: "def_legs_2",
  name: "Leg Press",
  bodyPart: "Legs"
}, {
  _id: "def_legs_3",
  name: "Leg Extensions",
  bodyPart: "Legs"
}, {
  _id: "def_back_1",
  name: "Pull-ups",
  bodyPart: "Back"
}, {
  _id: "def_back_2",
  name: "Deadlifts",
  bodyPart: "Back"
}, {
  _id: "def_back_3",
  name: "Lat Pulldowns",
  bodyPart: "Back"
}, {
  _id: "def_core_1",
  name: "Crunches",
  bodyPart: "Core"
}, {
  _id: "def_core_2",
  name: "Plank",
  bodyPart: "Core"
}, {
  _id: "def_cardio_1",
  name: "Treadmill",
  bodyPart: "Cardio"
}, {
  _id: "def_cardio_2",
  name: "Cycling",
  bodyPart: "Cardio"
}, {
  _id: "def_forearm_1",
  name: "Wrist Curls",
  bodyPart: "Forearm"
}];

export const genericDietPlan = [{
  dayNumber: 1,
  calories: 2850,
  protein: 165,
  carbs: 355,
  fats: 72,
  morningSnack: "150g Oats + 1 Scoop Whey",
  breakfast: "2 Brown Bread + Peanut Butter + 1 Banana",
  lunch: "200g Rice + 100g Veggies + 100g Paneer",
  eveningSnack: "1 Apple + 20 Almonds",
  preWorkout: "2 Bananas",
  postWorkout: "1 Scoop Whey + 200g Rice",
  dinner: "Dal + 2 Roti + 100g Veggies + 100g Paneer",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 2,
  calories: 2780,
  protein: 160,
  carbs: 345,
  fats: 70,
  morningSnack: "150g Poha + 1 Scoop Whey",
  breakfast: "2 Multigrain Toast + Peanut Butter + Apple",
  lunch: "3 Roti + 100g Paneer + Veggies",
  eveningSnack: "Mixed Fruits + 20 Peanuts",
  preWorkout: "2 Bananas",
  postWorkout: "1 Scoop Whey + 200g Rice",
  dinner: "Dal + Rice + Salad",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 3,
  calories: 2900,
  protein: 168,
  carbs: 360,
  fats: 73,
  morningSnack: "150g Upma + 1 Scoop Whey",
  breakfast: "Vegetable Sandwich + 1 Banana",
  lunch: "200g Rice + Dal + Veggies",
  eveningSnack: "Apple + 15 Cashews",
  preWorkout: "Banana + Black Coffee",
  postWorkout: "1 Scoop Whey + 200g Sweet Potato",
  dinner: "2 Roti + Paneer + Veggies",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 4,
  calories: 2820,
  protein: 162,
  carbs: 350,
  fats: 71,
  morningSnack: "150g Oats + 1 Scoop Whey",
  breakfast: "Oats Chilla + Peanut Butter",
  lunch: "3 Roti + Soya Chunks + Veggies",
  eveningSnack: "Orange + Roasted Chana",
  preWorkout: "2 Bananas",
  postWorkout: "1 Scoop Whey + 200g Rice",
  dinner: "Dal + 2 Roti + Mixed Veg",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 5,
  calories: 2870,
  protein: 166,
  carbs: 355,
  fats: 72,
  morningSnack: "150g Poha + 1 Scoop Whey",
  breakfast: "2 Brown Bread + Almond Butter + Banana",
  lunch: "200g Rice + Rajma + Veggies",
  eveningSnack: "Banana + Almonds",
  preWorkout: "Banana + Dates",
  postWorkout: "1 Scoop Whey + 200g Rice",
  dinner: "Paneer Bhurji + 2 Roti",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 6,
  calories: 2750,
  protein: 158,
  carbs: 340,
  fats: 69,
  morningSnack: "150g Dalia + 1 Scoop Whey",
  breakfast: "Vegetable Poha + Apple",
  lunch: "3 Roti + Paneer Bhurji + Veggies",
  eveningSnack: "Fruit Bowl",
  preWorkout: "2 Bananas",
  postWorkout: "1 Scoop Whey + 200g Sweet Potato",
  dinner: "Khichdi + Curd",
  bedtimeSnack: "250ml Milk"
}, {
  dayNumber: 7,
  calories: 2800,
  protein: 160,
  carbs: 345,
  fats: 70,
  morningSnack: "150g Oats + 1 Scoop Whey",
  breakfast: "Paneer Sandwich + Banana",
  lunch: "Rice + Chole + Salad",
  eveningSnack: "Apple + Walnuts",
  preWorkout: "Banana + Peanut Butter",
  postWorkout: "1 Scoop Whey + 200g Rice",
  dinner: "Dal + 2 Roti + Paneer",
  bedtimeSnack: "250ml Milk"
}];

export const MEMBER_PANEL_ROUTES: Record<string, string> = {
  overview: "/member/overview",
  my_plan: "/member/plan-invoices",
  health_monitor: "/member/health-monitor",
  workouts: "/member/workouts",
  library: "/member/workout-video",
  reports: "/member/reports",
  diet: "/member/diet",
  plans: "/member/plans",
  challenges: "/member/challenges",
  events: "/member/announcements",
  pt: "/member/personal-trainer"
};

export function getMemberPanelFromPath(pathname: string): string {
  const seg = pathname.replace("/member/", "").split("/")[0];
  const map: Record<string, string> = {
    overview: "overview",
    "plan-invoices": "my_plan",
    "health-monitor": "health_monitor",
    workouts: "workouts",
    "workout-video": "library",
    reports: "reports",
    diet: "diet",
    plans: "plans",
    challenges: "challenges",
    announcements: "events",
    "personal-trainer": "pt"
  };
  if (pathname === "/member" || pathname === "/member/") return "overview";
  return map[seg] || "not_found";
}

export type Tab = "overview" | "health_monitor" | "workouts" | "reports" | "plans" | "diet" | "library" | "pt" | "challenges" | "events" | "my_plan";
