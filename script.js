const mealPlans = {
  veg: {
    breakfast: [
      {
        title: "Breakfast",
        items: [
          { name: "Moong chilla", quantity: "3 pieces (180 g batter)", protein: 18 },
          { name: "Paneer stuffing", quantity: "120 g", protein: 22 },
          { name: "Mint chutney", quantity: "30 g", protein: 1 },
          { name: "Banana", quantity: "1 medium (100 g)", protein: 1 }
        ],
        allergens: ["dairy"]
      },
      {
        title: "Breakfast",
        items: [
          { name: "Vegetable oats upma", quantity: "250 g", protein: 10 },
          { name: "Curd", quantity: "200 g", protein: 8 },
          { name: "Papaya bowl", quantity: "150 g", protein: 1 }
        ],
        allergens: ["gluten", "dairy"]
      },
      {
        title: "Breakfast",
        items: [
          { name: "Besan cheela", quantity: "3 pieces (150 g batter)", protein: 16 },
          { name: "Sprouts salad", quantity: "180 g", protein: 12 },
          { name: "Coconut water", quantity: "250 ml", protein: 1 }
        ],
        allergens: []
      }
    ],
    lunch: [
      {
        title: "Lunch",
        items: [
          { name: "Paneer bhurji", quantity: "200 g paneer", protein: 36 },
          { name: "Jeera rice", quantity: "180 g cooked", protein: 4 },
          { name: "Cucumber salad", quantity: "120 g", protein: 1 }
        ],
        allergens: ["dairy"]
      },
      {
        title: "Lunch",
        items: [
          { name: "Dal tadka", quantity: "2 bowls (300 g)", protein: 18 },
          { name: "Roti", quantity: "2 medium", protein: 6 },
          { name: "Mixed vegetable sabzi", quantity: "180 g", protein: 4 }
        ],
        allergens: ["gluten"]
      },
      {
        title: "Lunch",
        items: [
          { name: "Rajma", quantity: "2 bowls (320 g)", protein: 20 },
          { name: "Brown rice", quantity: "180 g cooked", protein: 5 },
          { name: "Carrot-beet salad", quantity: "120 g", protein: 2 }
        ],
        allergens: []
      }
    ],
    dinner: [
      {
        title: "Dinner",
        items: [
          { name: "Tofu bhurji", quantity: "220 g tofu", protein: 24 },
          { name: "Millet roti", quantity: "2 medium", protein: 6 },
          { name: "Sauteed vegetables", quantity: "180 g", protein: 4 }
        ],
        allergens: ["soy", "gluten"]
      },
      {
        title: "Dinner",
        items: [
          { name: "Palak paneer", quantity: "180 g paneer", protein: 32 },
          { name: "Quinoa", quantity: "180 g cooked", protein: 8 },
          { name: "Onion-cucumber salad", quantity: "120 g", protein: 1 }
        ],
        allergens: ["dairy"]
      },
      {
        title: "Dinner",
        items: [
          { name: "Chana masala", quantity: "2 bowls (300 g)", protein: 18 },
          { name: "Steamed rice", quantity: "150 g cooked", protein: 4 },
          { name: "Lemon salad", quantity: "100 g", protein: 1 }
        ],
        allergens: []
      }
    ]
  },
  "non-veg": {
    breakfast: [
      {
        title: "Breakfast",
        items: [
          { name: "Masala omelette", quantity: "4 whole eggs", protein: 24 },
          { name: "Whole wheat toast", quantity: "2 slices", protein: 6 },
          { name: "Apple", quantity: "1 medium (120 g)", protein: 1 }
        ],
        allergens: ["eggs", "gluten"]
      },
      {
        title: "Breakfast",
        items: [
          { name: "Egg bhurji", quantity: "4 whole eggs", protein: 24 },
          { name: "Poha", quantity: "220 g", protein: 6 },
          { name: "Curd", quantity: "200 g", protein: 8 }
        ],
        allergens: ["eggs", "dairy"]
      },
      {
        title: "Breakfast",
        items: [
          { name: "Chicken sandwich filling", quantity: "120 g chicken breast", protein: 32 },
          { name: "Brown bread", quantity: "4 slices", protein: 10 },
          { name: "Orange", quantity: "1 medium", protein: 1 }
        ],
        allergens: ["gluten"]
      }
    ],
    lunch: [
      {
        title: "Lunch",
        items: [
          { name: "Grilled chicken breast", quantity: "250 g", protein: 52 },
          { name: "Jeera rice", quantity: "180 g cooked", protein: 4 },
          { name: "Dal", quantity: "1 bowl (150 g)", protein: 9 },
          { name: "Salad", quantity: "120 g", protein: 2 }
        ],
        allergens: []
      },
      {
        title: "Lunch",
        items: [
          { name: "Fish curry", quantity: "220 g fish", protein: 42 },
          { name: "Steamed rice", quantity: "180 g cooked", protein: 4 },
          { name: "Sauteed beans", quantity: "150 g", protein: 4 }
        ],
        allergens: []
      },
      {
        title: "Lunch",
        items: [
          { name: "Chicken curry", quantity: "230 g chicken", protein: 46 },
          { name: "Roti", quantity: "2 medium", protein: 6 },
          { name: "Cucumber raita", quantity: "150 g", protein: 5 }
        ],
        allergens: ["gluten", "dairy"]
      }
    ],
    dinner: [
      {
        title: "Dinner",
        items: [
          { name: "Tandoori chicken", quantity: "220 g", protein: 46 },
          { name: "Sauteed vegetables", quantity: "180 g", protein: 4 },
          { name: "Sweet potato", quantity: "180 g", protein: 3 }
        ],
        allergens: []
      },
      {
        title: "Dinner",
        items: [
          { name: "Egg curry", quantity: "4 whole eggs", protein: 24 },
          { name: "Rice", quantity: "180 g cooked", protein: 4 },
          { name: "Onion salad", quantity: "100 g", protein: 1 }
        ],
        allergens: ["eggs"]
      },
      {
        title: "Dinner",
        items: [
          { name: "Fish tikka", quantity: "220 g fish", protein: 42 },
          { name: "Millet khichdi", quantity: "220 g", protein: 8 },
          { name: "Vegetable soup", quantity: "250 ml", protein: 3 }
        ],
        allergens: []
      }
    ]
  }
};

const workouts = {
  beginner: [
    "Day 1: Push - push-ups, dumbbell shoulder press, incline press, tricep dips",
    "Day 2: Pull - assisted pull-ups, rows, bicep curls, face pulls",
    "Day 3: Legs - squats, lunges, Romanian deadlifts, calf raises",
    "Day 4: Rest or light walking",
    "Day 5: Push - repeat with slightly better form and control",
    "Day 6: Pull - repeat with moderate intensity",
    "Day 7: Legs + mobility and stretching"
  ],
  intermediate: [
    "Day 1: Push - bench press, shoulder press, incline dumbbell press, cable fly, triceps pushdown",
    "Day 2: Pull - pull-ups, barbell rows, lat pulldown, curls, rear delt raises",
    "Day 3: Legs - squats, leg press, RDL, hamstring curl, calf raises",
    "Day 4: Recovery - core work and brisk walking",
    "Day 5: Upper hypertrophy focus",
    "Day 6: Lower hypertrophy focus",
    "Day 7: Rest"
  ],
  advanced: [
    "Day 1: Heavy push strength session",
    "Day 2: Heavy pull strength session",
    "Day 3: Heavy legs strength session",
    "Day 4: Active recovery and mobility",
    "Day 5: Push hypertrophy volume session",
    "Day 6: Pull and posterior-chain hypertrophy session",
    "Day 7: Legs hypertrophy plus conditioning finisher"
  ]
};

const form = document.getElementById("plannerForm");
const formMessage = document.getElementById("formMessage");
const proteinRange = document.getElementById("proteinRange");
const proteinNote = document.getElementById("proteinNote");
const foodList = document.getElementById("foodList");
const workoutList = document.getElementById("workoutList");
const muscleGain = document.getElementById("muscleGain");
const mlExplanation = document.getElementById("mlExplanation");
const heroGain = document.getElementById("heroGain");

function formatRange(min, max, unit) {
  return `${min.toFixed(1)}-${max.toFixed(1)} ${unit}`;
}

function getSelectedAllergies() {
  return Array.from(document.querySelectorAll('input[name="allergy"]:checked')).map((input) => input.value);
}

function validateInput(weight, gender, diet) {
  if (!weight || !gender || !diet) {
    return "Please fill in weight, gender, and diet preference.";
  }

  if (weight < 35 || weight > 180) {
    return "Please enter a weight between 35 kg and 180 kg for safe guidance.";
  }

  return "";
}

function calculateProtein(weight) {
  return {
    min: weight * 1.6,
    max: weight * 2.2
  };
}

function pickSafeMeal(options, allergies, fallbackText) {
  const match = options.find((meal) => meal.allergens.every((item) => !allergies.includes(item)));
  return match || {
    title: fallbackText,
    items: [{ name: "No exact safe match found", quantity: "Custom review needed", protein: 0 }]
  };
}

function buildMealPlan(diet, allergies) {
  const plan = mealPlans[diet];
  return [
    pickSafeMeal(plan.breakfast, allergies, "Breakfast"),
    pickSafeMeal(plan.lunch, allergies, "Lunch"),
    pickSafeMeal(plan.dinner, allergies, "Dinner")
  ];
}

function predictMuscleGain(weight, experience, gender) {
  let baseMin = 0.22;
  let baseMax = 0.38;

  if (weight < 50) {
    baseMin = 0.16;
    baseMax = 0.28;
  } else if (weight >= 50 && weight < 70) {
    baseMin = 0.24;
    baseMax = 0.4;
  } else if (weight >= 70) {
    baseMin = 0.2;
    baseMax = 0.34;
  }

  const modifiers = {
    beginner: 0.06,
    intermediate: 0.02,
    advanced: -0.02
  };

  const genderModifier = gender === "male" ? 0.02 : gender === "female" ? -0.01 : 0;
  const adjustedMin = Math.max(0.1, baseMin + modifiers[experience] + genderModifier);
  const adjustedMax = Math.max(adjustedMin + 0.05, baseMax + modifiers[experience] + genderModifier);

  return {
    min: adjustedMin,
    max: adjustedMax
  };
}

function updateList(container, items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    container.appendChild(li);
  });
}

function flattenMealPlan(meals) {
  return meals.flatMap((meal) => {
    const totalProtein = meal.items.reduce((sum, item) => sum + item.protein, 0);
    const lines = [`${meal.title} total: ${totalProtein} g protein`];

    meal.items.forEach((item) => {
      lines.push(`${meal.title} - ${item.name}: ${item.quantity}, ${item.protein} g protein`);
    });

    return lines;
  });
}

async function savePlanToBackend(payload) {
  try {
    const response = await fetch("http://localhost:4000/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Save failed");
    }

    return true;
  } catch (error) {
    return false;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const weight = Number(document.getElementById("weight").value);
  const gender = document.getElementById("gender").value;
  const diet = document.getElementById("diet").value;
  const experience = document.getElementById("experience").value;
  const allergies = getSelectedAllergies();

  const error = validateInput(weight, gender, diet);

  if (error) {
    formMessage.textContent = error;
    formMessage.style.color = "#b13b19";
    return;
  }

  const protein = calculateProtein(weight);
  const meals = buildMealPlan(diet, allergies);
  const gain = predictMuscleGain(weight, experience, gender);
  const payload = {
    profile: {
      weight,
      gender,
      diet,
      experience,
      allergies
    },
    protein,
    meals,
    workout: workouts[experience],
    muscleGain: gain,
    createdAt: new Date().toISOString()
  };

  proteinRange.textContent = formatRange(protein.min, protein.max, "g/day");
  proteinNote.textContent = `Based on ${weight} kg body weight for lean muscle support.`;
  updateList(foodList, flattenMealPlan(meals));
  updateList(workoutList, workouts[experience]);

  const gainText = `~${formatRange(gain.min, gain.max, "kg/week")}`;
  muscleGain.textContent = gainText;
  heroGain.textContent = gainText.replace("~", "");
  mlExplanation.textContent = `Prediction uses body-weight patterning, ${gender} recovery assumptions, and ${experience}-level training expectations to keep the result realistic and safe.`;

  const saved = await savePlanToBackend(payload);
  formMessage.textContent = saved
    ? "Plan generated and sent to the backend successfully. If MongoDB Atlas is connected, it will be saved there."
    : "Plan generated locally. Start the backend and connect MongoDB Atlas to save user plans in the cloud.";
  formMessage.style.color = saved ? "#1e6f5c" : "#b13b19";

  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
});
