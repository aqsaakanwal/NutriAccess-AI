/* =========================================
   NutriAccess AI
   Student Food Access & Nutrition Prototype
   Supabase online submissions + local dashboard cache
========================================= */

/* =========================================
   SUPABASE CONNECTION
========================================= */

const SUPABASE_URL = "https://jwmmtfmwnyltunjrazfh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZjJyYTDR5G7oZW2Sn5h2pg_uPQiqyUm";

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const STORAGE_SURVEYS = "nutriaccess_survey_responses_v1";
const STORAGE_FEEDBACK = "nutriaccess_feedback_v1";

/* =========================================
   FOOD DATABASE
========================================= */

const foods = [
  { name:"Egg", serving:"1 large", cost:40, calories:72, protein:6.3, fiber:0, category:"protein dairy", notes:"Complete protein source" },
  { name:"Boiled Egg", serving:"1 large", cost:40, calories:78, protein:6.3, fiber:0, category:"protein dairy", notes:"Simple protein option" },
  { name:"Milk", serving:"250 ml", cost:75, calories:150, protein:8, fiber:0, category:"dairy protein", notes:"Provides calcium and protein" },
  { name:"Plain Yogurt", serving:"150 g", cost:60, calories:90, protein:5, fiber:0, category:"dairy protein", notes:"Protein and calcium" },
  { name:"Chicken Breast", serving:"100 g cooked", cost:180, calories:165, protein:31, fiber:0, category:"protein", notes:"High protein" },
  { name:"Chicken Leg", serving:"100 g cooked", cost:150, calories:190, protein:27, fiber:0, category:"protein", notes:"Protein source" },
  { name:"Fish", serving:"100 g cooked", cost:200, calories:180, protein:24, fiber:0, category:"protein", notes:"Protein source" },
  { name:"Beef", serving:"100 g cooked", cost:250, calories:250, protein:26, fiber:0, category:"protein", notes:"Protein and iron" },
  { name:"Paneer", serving:"100 g", cost:180, calories:265, protein:18, fiber:0, category:"protein dairy", notes:"Vegetarian protein" },
  { name:"Tofu", serving:"100 g", cost:180, calories:145, protein:15, fiber:1, category:"protein", notes:"Plant-based protein" },

  { name:"Cooked Lentils / Daal", serving:"1 cup", cost:65, calories:230, protein:18, fiber:15, category:"legume protein fiber", notes:"Protein, iron and fiber" },
  { name:"Cooked Chickpeas", serving:"1 cup", cost:75, calories:269, protein:14.5, fiber:12.5, category:"legume protein fiber", notes:"Plant protein and fiber" },
  { name:"Cooked Kidney Beans", serving:"1 cup", cost:85, calories:225, protein:15, fiber:13, category:"legume protein fiber", notes:"Protein and fiber" },
  { name:"Cooked Mung Beans", serving:"1 cup", cost:70, calories:212, protein:14, fiber:15, category:"legume protein fiber", notes:"Plant protein" },
  { name:"Roasted Chana", serving:"50 g", cost:35, calories:180, protein:9, fiber:8, category:"legume protein fiber", notes:"Portable snack" },
  { name:"Peanuts", serving:"30 g", cost:35, calories:170, protein:7, fiber:2.5, category:"protein fiber", notes:"Energy, protein and healthy fats" },
  { name:"Almonds", serving:"30 g", cost:100, calories:174, protein:6.3, fiber:3.8, category:"protein fiber", notes:"Fiber and healthy fats" },
  { name:"Sesame Seeds", serving:"15 g", cost:30, calories:86, protein:2.7, fiber:1.7, category:"protein fiber", notes:"Minerals and healthy fats" },

  { name:"Whole Wheat Roti", serving:"1 medium", cost:25, calories:120, protein:3.5, fiber:3, category:"grain fiber", notes:"Whole grain carbohydrate" },
  { name:"White Rice", serving:"1 cup cooked", cost:45, calories:205, protein:4.3, fiber:0.6, category:"grain", notes:"Energy source" },
  { name:"Brown Rice", serving:"1 cup cooked", cost:65, calories:215, protein:5, fiber:3.5, category:"grain fiber", notes:"Whole grain option" },
  { name:"Oats", serving:"40 g dry", cost:55, calories:152, protein:5.3, fiber:4, category:"grain fiber", notes:"Whole grain breakfast" },
  { name:"Whole Wheat Bread", serving:"2 slices", cost:45, calories:160, protein:7, fiber:4, category:"grain fiber", notes:"Whole grain option" },
  { name:"Potato", serving:"1 medium boiled", cost:35, calories:160, protein:4, fiber:3.8, category:"vegetable", notes:"Carbohydrate and potassium" },
  { name:"Sweet Potato", serving:"1 medium cooked", cost:65, calories:130, protein:2.5, fiber:4, category:"vegetable fiber", notes:"Fiber and beta-carotene" },

  { name:"Spinach", serving:"1 cup cooked", cost:55, calories:41, protein:5.3, fiber:4.3, category:"vegetable fiber", notes:"Folate and iron" },
  { name:"Carrot", serving:"1 medium", cost:25, calories:25, protein:0.6, fiber:1.7, category:"vegetable fiber", notes:"Beta-carotene" },
  { name:"Tomato", serving:"1 medium", cost:30, calories:22, protein:1.1, fiber:1.5, category:"vegetable fiber", notes:"Vitamin C and other nutrients" },
  { name:"Cucumber", serving:"1 medium", cost:30, calories:30, protein:1.3, fiber:1.5, category:"vegetable fiber", notes:"Water-rich vegetable" },
  { name:"Cabbage", serving:"1 cup chopped", cost:35, calories:22, protein:1.1, fiber:2.2, category:"vegetable fiber", notes:"Fiber and vitamin C" },
  { name:"Mixed Seasonal Vegetables", serving:"1 cup cooked", cost:70, calories:100, protein:3, fiber:5, category:"vegetable fiber", notes:"Variety of nutrients" },
  { name:"Green Peas", serving:"1 cup cooked", cost:70, calories:134, protein:8.6, fiber:8.8, category:"vegetable legume protein fiber", notes:"Protein and fiber" },
  { name:"Onion", serving:"1 medium", cost:25, calories:44, protein:1.2, fiber:1.9, category:"vegetable fiber", notes:"Flavor and fiber" },
  { name:"Broccoli", serving:"1 cup cooked", cost:120, calories:55, protein:3.7, fiber:5.1, category:"vegetable fiber", notes:"Vitamin C and fiber" },

  { name:"Apple", serving:"1 medium", cost:90, calories:95, protein:0.5, fiber:4.4, category:"fruit fiber", notes:"Fiber-rich fruit" },
  { name:"Banana", serving:"1 medium", cost:45, calories:105, protein:1.3, fiber:3.1, category:"fruit fiber", notes:"Energy and potassium" },
  { name:"Mango", serving:"1 cup sliced", cost:100, calories:100, protein:1.4, fiber:2.6, category:"fruit fiber", notes:"Vitamin C and beta-carotene" },
  { name:"Orange", serving:"1 medium", cost:65, calories:62, protein:1.2, fiber:3.1, category:"fruit fiber", notes:"Vitamin C" },
  { name:"Guava", serving:"1 medium", cost:50, calories:68, protein:2.6, fiber:5.4, category:"fruit fiber", notes:"Vitamin C and fiber" },
  { name:"Dates", serving:"3 dates", cost:45, calories:200, protein:1.7, fiber:4.8, category:"fruit fiber", notes:"Energy and fiber" },
  { name:"Watermelon", serving:"1 cup", cost:55, calories:46, protein:0.9, fiber:0.6, category:"fruit", notes:"Hydrating fruit" },
  { name:"Lemon", serving:"1 medium", cost:20, calories:17, protein:0.6, fiber:1.6, category:"fruit fiber", notes:"Vitamin C" },
  { name:"Papaya", serving:"1 cup", cost:65, calories:55, protein:0.9, fiber:2.5, category:"fruit fiber", notes:"Vitamin C and fiber" },
  { name:"Pomegranate", serving:"1/2 cup arils", cost:100, calories:72, protein:1.5, fiber:3.5, category:"fruit fiber", notes:"Fiber and polyphenols" },

  { name:"Cooking Oil", serving:"1 tsp", cost:10, calories:40, protein:0, fiber:0, category:"fat", notes:"Energy source; use moderate amounts" },
  { name:"Olive Oil", serving:"1 tsp", cost:35, calories:40, protein:0, fiber:0, category:"fat", notes:"Unsaturated fat" },
  { name:"Peanut Butter", serving:"1 tbsp", cost:45, calories:95, protein:3.5, fiber:1, category:"protein fat", notes:"Energy and protein" },
  { name:"Chia Seeds", serving:"15 g", cost:50, calories:73, protein:2.5, fiber:5.2, category:"protein fiber fat", notes:"Fiber and omega-3 ALA" },
  { name:"Flax Seeds", serving:"15 g", cost:30, calories:80, protein:2.7, fiber:4.1, category:"protein fiber fat", notes:"Fiber and ALA" }
];

/* =========================================
   HELPERS
========================================= */

function $(id) {
  return document.getElementById(id);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function readStorage(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

function selectedOptions(selectElement) {
  return Array.from(selectElement.selectedOptions).map(option => option.value);
}

function percentage(part, total) {
  if (!total) return "--";
  return Math.round((part / total) * 100) + "%";
}

function countValues(data, key) {
  const counts = {};
  data.forEach(item => {
    const value = item[key] || "Not reported";
    counts[value] = (counts[value] || 0) + 1;
  });
  return counts;
}

function countArrayValues(data, key) {
  const counts = {};
  data.forEach(item => {
    const values = Array.isArray(item[key]) ? item[key] : [];
    values.forEach(value => {
      counts[value] = (counts[value] || 0) + 1;
    });
  });
  return counts;
}

/* =========================================
   FOOD DATABASE RENDERING
========================================= */

function renderFoods() {
  const search = $("foodSearch").value.toLowerCase().trim();
  const filter = $("foodFilter").value;

  let filtered = foods.filter(food => {
    const matchesSearch =
      food.name.toLowerCase().includes(search) ||
      food.category.toLowerCase().includes(search) ||
      food.notes.toLowerCase().includes(search);

    let matchesFilter = true;

    if (filter === "protein") matchesFilter = food.protein >= 8;
    if (filter === "fiber") matchesFilter = food.fiber >= 4;
    if (filter === "lowcal") matchesFilter = food.calories <= 100;
    if (filter === "lowcost") matchesFilter = food.cost <= 50;
    if (filter === "fruit") matchesFilter = food.category.includes("fruit");
    if (filter === "vegetable") matchesFilter = food.category.includes("vegetable");
    if (filter === "dairy") matchesFilter = food.category.includes("dairy");
    if (filter === "grain") matchesFilter = food.category.includes("grain");
    if (filter === "legume") matchesFilter = food.category.includes("legume");

    return matchesSearch && matchesFilter;
  });

  $("foodTable").innerHTML = filtered.length
    ? filtered.map(food => `
      <tr>
        <td><strong>${escapeHTML(food.name)}</strong><br><span class="muted">${escapeHTML(food.notes)}</span></td>
        <td>${escapeHTML(food.serving)}</td>
        <td>${food.cost}</td>
        <td>${food.calories}</td>
        <td>${food.protein}</td>
        <td>${food.fiber}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="6">No matching foods found. Try another search or filter.</td></tr>`;

  $("foodCount").textContent = `Showing ${filtered.length} of ${foods.length} foods.`;
}

$("foodSearch").addEventListener("input", renderFoods);
$("foodFilter").addEventListener("change", renderFoods);

/* =========================================
   BUDGET MEAL PLANNER
========================================= */

const mealIdeas = [
  {
    name:"Daal, Roti & Seasonal Vegetable",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:170,
    detail:"Lentils with whole wheat roti and seasonal vegetables. Provides plant protein, fiber, and energy."
  },
  {
    name:"Egg, Roti & Tomato",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:140,
    detail:"Egg with roti and tomato or cucumber. A practical meal with protein and vegetables."
  },
  {
    name:"Chana & Roti Bowl",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:160,
    detail:"Chickpeas with roti and a seasonal salad. Provides protein, fiber, and carbohydrates."
  },
  {
    name:"Rice, Daal & Vegetables",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:180,
    detail:"Rice, lentils, and cooked vegetables. Combines energy, plant protein, and fiber."
  },
  {
    name:"Yogurt, Oats & Banana",
    vegetarian:true,
    highprotein:false,
    simple:true,
    cost:190,
    detail:"A simple breakfast idea with dairy, whole grains, and fruit."
  },
  {
    name:"Chicken, Rice & Vegetables",
    vegetarian:false,
    highprotein:true,
    simple:true,
    cost:300,
    detail:"Chicken with rice and vegetables. A protein-rich meal with a carbohydrate and vegetable source."
  },
  {
    name:"Roasted Chana & Fruit Snack",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:100,
    detail:"A snack combination offering plant protein, fiber, and fruit."
  },
  {
    name:"Potato, Egg & Roti",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:150,
    detail:"Potato and egg with roti. Provides energy and protein."
  },
  {
    name:"Mung Bean Daal & Rice",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:160,
    detail:"Mung beans with rice and seasonal vegetables. A plant-based meal combination."
  },
  {
    name:"Milk, Bread & Peanut Butter",
    vegetarian:true,
    highprotein:true,
    simple:true,
    cost:200,
    detail:"A quick option combining dairy, grain, and peanut-based protein and fat."
  }
];
/* =========================================
   NUTRITION DEMO ASSISTANT
========================================= */

const nutritionAnswers = [
  {
    keys:["high protein","protein foods","protein rich","protein source","affordable protein"],
    answer:"Affordable protein options may include daal, chickpeas, mung beans, roasted chana, eggs, milk, yogurt, and peanuts. Cost and availability vary by location. Combining legumes with grains can provide a useful mix of amino acids across the day. Try filtering the Food Database for higher-protein foods."
  },
  {
    keys:["iron","anemia","anaemia"],
    answer:"Iron-containing foods include lentils, chickpeas, beans, spinach, meat, and fortified foods where available. Plant-based iron is absorbed less efficiently than iron from animal foods. Vitamin C-rich foods such as guava, citrus, or tomatoes can help improve absorption of non-heme iron. Fatigue alone does not diagnose iron deficiency; persistent symptoms should be discussed with a qualified healthcare professional."
  },
  {
    keys:["calcium","bone health"],
    answer:"Calcium sources include milk, yogurt, some cheeses, calcium-fortified foods, and certain leafy vegetables. The amount available depends on the food and portion. Calcium needs vary with age and life stage, so a varied diet is important."
  },
  {
    keys:["fiber","constipation","digestion"],
    answer:"Fiber sources include lentils, chickpeas, beans, whole wheat roti, oats, vegetables, fruits, and seeds. Increase fiber gradually and drink enough fluids. If digestive symptoms persist or are severe, seek advice from a healthcare professional."
  },
  {
    keys:["vitamin c","immunity","immune system","mango"],
    answer:"Mango provides vitamin C, beta-carotene, and some fiber. Vitamin C supports normal immune function, but no single food can guarantee stronger immunity or prevent illness. A varied diet, adequate sleep, hydration, and appropriate healthcare all matter. Mango can be part of a balanced diet if you enjoy it and it fits your budget."
  },
  {
    keys:["healthy breakfast","breakfast ideas","morning meal"],
    answer:"Affordable breakfast ideas might include egg with roti, oats with milk and banana, yogurt with fruit, or roasted chana with a simple breakfast. Try including a grain or other energy source plus protein or dairy and fruit when available. Choose options that fit your appetite, schedule, and budget."
  },
  {
    keys:["balanced meal","balanced plate","healthy meal"],
    answer:"A practical balanced meal often includes a carbohydrate source such as roti or rice, a protein source such as daal, beans, eggs, fish, or chicken, and vegetables or fruit. Some dietary patterns also include dairy or other calcium-rich foods. Exact needs differ by person, activity, age, and health status."
  },
  {
    keys:["300 pkr","500 pkr","low budget","cheap healthy","affordable meal","student budget","limited budget","budget meal"],
    answer:"For a tight student food budget, consider building meals around daal, chickpeas, eggs when affordable, seasonal vegetables, roti, rice, oats, and locally available fruit. Compare local prices and plan meals using ingredients that can be reused across several dishes. This prototype's meal prices are illustrative, so check actual market or campus prices before relying on a plan."
  },
  {
    keys:["vegetarian protein","vegetarian diet","vegan protein","plant protein"],
    answer:"Plant-based protein sources include lentils, chickpeas, kidney beans, mung beans, peas, soy foods, peanuts, seeds, and whole grains. A varied pattern across the day can help provide essential amino acids. If avoiding all animal foods, also plan for nutrients such as vitamin B12, calcium, iron, and vitamin D."
  },
  {
    keys:["roti or rice","rice or roti","better rice","better roti"],
    answer:"Neither rice nor roti is automatically better for everyone. Whole wheat roti usually provides more fiber than white rice, while rice can be useful as an energy source and may be easier to tolerate for some people. Portion, preparation, overall meal balance, preferences, and affordability matter."
  },
  {
    keys:["dates","date snack"],
    answer:"Dates provide energy, carbohydrates, and some fiber and minerals. They can be a convenient snack, but they are concentrated in natural sugars and calories. Pairing a few dates with yogurt or nuts may make a more substantial snack, depending on your needs and budget."
  },
  {
    keys:["fruit and vegetables","more vegetables","more fruits","vegetable intake"],
    answer:"Try adding one affordable seasonal fruit or vegetable at a time. Options may include carrots, tomatoes, cabbage, spinach, guava, bananas, or other local produce. Frozen or properly stored produce can also be useful where available. Wash produce with safe water and avoid foods that show spoilage."
  },
  {
    keys:["hydration","water intake","drink water","dehydration"],
    answer:"Water needs vary with temperature, activity, body size, and health. Drinking regularly through the day and responding to thirst is a practical starting point for many people. People with certain medical conditions may need individualized fluid guidance from a healthcare professional."
  },
  {
    keys:["food safety","food storage","leftover","food poisoning"],
    answer:"Basic food safety includes washing hands, using clean utensils, separating raw meat from ready-to-eat foods, cooking foods thoroughly, and refrigerating perishable leftovers promptly when refrigeration is available. Avoid leaving cooked food at room temperature for extended periods. Local conditions and food type affect safe storage time."
  },
  {
    keys:["food insecurity","food access","food assistance","can't afford food","cannot afford food","hungry student"],
    answer:"Food insecurity means having limited or uncertain access to enough nutritious food. Possible supports may include university student welfare services, campus food programs, local community organizations, food banks where available, or trusted social support. Availability differs by location. NutriAccess AI is exploring ways to identify student barriers and improve access to useful resources."
  },
  {
    keys:["food waste","waste food","leftover planning"],
    answer:"Food waste reduction ideas include planning meals before shopping, storing foods correctly, using leftovers safely, buying amounts you can realistically eat, and using flexible recipes for seasonal vegetables. Do not eat food if its safety is uncertain."
  },
  {
    keys:["before exercise","pre workout","after exercise","post workout","workout food","sports nutrition"],
    answer:"A meal or snack before activity may include carbohydrates for energy, such as fruit, bread, oats, or rice. After exercise, a meal containing protein and carbohydrates can support recovery. Exact needs depend on activity, duration, goals, and health. This prototype cannot provide personalized sports nutrition prescriptions."
  },
  {
    keys:["weekly meal plan","meal planning","plan meals"],
    answer:"A simple weekly plan can repeat affordable ingredients across different meals: daal, chickpeas, eggs if affordable, seasonal vegetables, roti, rice, oats, and fruit. Plan a few breakfasts, lunches, and dinners, then estimate actual local costs. Include variety and avoid relying on a single food for all nutritional needs."
  },
  {
    keys:["weight loss","lose weight","diet for weight"],
    answer:"Healthy weight management is individual and depends on health, age, activity, and other factors. Regular balanced meals, a variety of foods, and sustainable habits are generally more helpful than extreme restriction. I cannot assess your personal health or prescribe a weight-loss diet. Consider a qualified dietitian or healthcare professional for tailored advice."
  },
  {
    keys:["diabetes","blood sugar","sugar patient"],
    answer:"Food needs for diabetes vary depending on medications, glucose patterns, health, and personal circumstances. Carbohydrate portions, fiber-rich foods, and meal patterns may matter, but this demo cannot provide individualized diabetes management. Please consult a qualified healthcare professional or dietitian for tailored guidance."
  },
  {
    keys:["allergy","food allergic","gluten","lactose intolerance"],
    answer:"Food allergies and intolerances require careful individual planning. Check ingredient labels, avoid known allergens, and prevent cross-contact where relevant. If you have a diagnosed allergy or a history of severe reactions, follow your healthcare professional's advice. This prototype cannot confirm that a food is safe for you."
  },
  {
    keys:["compare egg and daal","egg vs daal","compare foods","food comparison"],
    answer:"An egg provides high-quality protein in a relatively compact serving, while cooked daal provides plant protein plus substantial fiber and carbohydrates. Both can fit into a balanced eating pattern. Their affordability varies, so compare actual local prices, serving sizes, and your dietary preferences."
  },
  {
    keys:["college student health","student nutrition","students health"],
    answer:"Student nutrition can be affected by food budgets, class schedules, cooking access, hostel or cafeteria options, stress, and food availability. NutriAccess AI's survey is designed to collect voluntary self-reported experiences and identify common barriers, not diagnose health conditions."
  },
  {
    keys:["research","survey","dashboard","data collection"],
    answer:"This prototype includes a voluntary student food access survey and a local research dashboard. Survey responses are stored in this browser only and are not shared online. For formal research, use an approved study protocol, informed consent, appropriate ethics review, privacy safeguards, and secure data management."
  },
  {
    keys:["hello","hi","hey","assalam","salam"],
    answer:"Hello! I'm NutriAccess AI's demo nutrition assistant. You can ask me about affordable foods, protein, iron, fiber, balanced meals, food safety, or student food access. What would you like to know?"
  }
];

function getNutritionAnswer(question) {
  const q = question.toLowerCase();

  for (const item of nutritionAnswers) {
    if (item.keys.some(key => q.includes(key))) {
      return item.answer;
    }
  }

  if (q.includes("what") || q.includes("how") || q.includes("food") || q.includes("eat")) {
    return "I can help explore general nutrition and food access topics, but this demo has limited rule-based responses. Try asking about affordable high-protein foods, iron, calcium, fiber, balanced meals, student food budgets, food availability, or meal skipping. For specific health symptoms, medical conditions, allergies, or personalized dietary treatment, consult a qualified professional.";
  }

  return "Thanks for your question! This prototype assistant currently supports topics such as affordable food choices, nutrients, balanced meals, food safety, student food access, and meal planning. Try asking a question in one of these areas. Answers are educational and may be incomplete.";
}

function addChatMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type === "user" ? "user-message" : "bot-message"}`;
  message.textContent = text;
  $("chatMessages").appendChild(message);
  $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
}

function sendChatQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;

  addChatMessage(cleanQuestion, "user");
  const answer = getNutritionAnswer(cleanQuestion);

  setTimeout(() => addChatMessage(answer, "bot"), 120);
}

$("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("chatInput");
  sendChatQuestion(input.value);
  input.value = "";
});

document.querySelectorAll(".prompt-chip").forEach(button => {
  button.addEventListener("click", () => {
    sendChatQuestion(button.dataset.question || button.textContent);
  });
});
/* =========================================
   STUDENT SURVEY SUBMISSION
========================================= */

$("surveyForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!$("surveyConsent").checked) {
    showMessage("surveyMessage", "Please confirm your consent before submitting.", false);
    return;
  }

  if (!supabaseClient) {
    showMessage("surveyMessage", "Supabase library is not loaded. Add the Supabase CDN script to index.html before script.js, then refresh.", false);
    return;
  }

  const response = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString(),
    ageRange: $("ageRange").value,
    studentType: $("studentType").value,
    livingStatus: $("livingStatus").value,
    budgetRange: $("budgetRange").value,
    budgetSufficient: $("budgetSufficient").value,
    healthyAvailability: $("healthyAvailability").value,
    mealSkipping: $("mealSkipping").value,
    foodBarriers: selectedOptions($("foodBarriers")),
    foodGroups: selectedOptions($("foodGroups")),
    wellbeing: $("wellbeing").value,
    foodConcern: $("foodConcern").value.trim(),
    featureRequest: $("featureRequest").value.trim()
  };

  const databaseRecord = {
    age_range: response.ageRange,
    student_type: response.studentType,
    living_status: response.livingStatus,
    budget_range: response.budgetRange,
    budget_sufficient: response.budgetSufficient,
    healthy_availability: response.healthyAvailability,
    meal_skipping: response.mealSkipping,
    food_barriers: response.foodBarriers,
    food_groups: response.foodGroups,
    wellbeing: response.wellbeing,
    food_concern: response.foodConcern || null,
    feature_request: response.featureRequest || null,
    consent: true
  };

  const { error } = await supabaseClient
    .from("survey_responses")
    .insert([databaseRecord]);

  if (error) {
    console.error("Supabase survey insert error:", error);
    showMessage("surveyMessage", "Submission could not reach the online database. Please try again. If it continues, check the Supabase table and RLS insert policy.", false);
    return;
  }

  // Keep a browser-local copy for the existing dashboard and CSV export.
  const responses = readStorage(STORAGE_SURVEYS);
  responses.push(response);
  saveStorage(STORAGE_SURVEYS, responses);

  $("surveyForm").reset();
  showMessage("surveyMessage", "Thank you! Your survey response was submitted to the NutriAccess AI online research database. This browser also keeps a local copy for the demo dashboard.", true);
  renderDashboard();

  setTimeout(() => {
    $("dashboard").scrollIntoView({ behavior: "smooth" });
  }, 600);
});


function showMessage(elementId, message, success) {
  const element = $(elementId);
  element.textContent = message;
  element.className = `form-message ${success ? "success" : "error"}`;
}

/* =========================================
   FEEDBACK FORM
========================================= */

$("feedbackForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!$("feedbackConsent").checked) {
    showMessage("feedbackMessage", "Please confirm consent before submitting.", false);
    return;
  }

  if (!supabaseClient) {
    showMessage("feedbackMessage", "Supabase library is not loaded. Add the Supabase CDN script to index.html before script.js, then refresh.", false);
    return;
  }

  const feedback = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString(),
    feature: $("feedbackFeature").value,
    rating: Number($("feedbackRating").value),
    budgetMatch: $("feedbackBudget").value,
    comments: $("feedbackText").value.trim()
  };

  const databaseRecord = {
    feature: feedback.feature,
    rating: feedback.rating,
    budget_match: feedback.budgetMatch,
    comments: feedback.comments || null
  };

  const { error } = await supabaseClient
    .from("user_feedback")
    .insert([databaseRecord]);

  if (error) {
    console.error("Supabase feedback insert error:", error);
    showMessage("feedbackMessage", "Feedback could not be submitted to the online database. Please try again.", false);
    return;
  }

  // Keep a browser-local copy for the existing dashboard.
  const allFeedback = readStorage(STORAGE_FEEDBACK);
  allFeedback.push(feedback);
  saveStorage(STORAGE_FEEDBACK, allFeedback);

  $("feedbackForm").reset();
  showMessage("feedbackMessage", "Thank you! Your feedback was submitted to the online database. This browser also keeps a local copy for the demo dashboard.", true);
  renderDashboard();
});


/* =========================================
   RESEARCH DASHBOARD
========================================= */

function renderBarChart(elementId, counts) {
  const container = $(elementId);
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  if (!entries.length) {
    container.innerHTML = `<p class="muted">No responses yet.</p>`;
    return;
  }

  const maxValue = Math.max(...entries.map(entry => entry[1]), 1);

  container.innerHTML = entries.map(([label, value]) => {
    const width = Math.max((value / maxValue) * 100, 0);

    return `
      <div class="bar-item">
        <span class="bar-label">${escapeHTML(label)}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${width}%"></div>
        </div>
        <span class="bar-value">${value}</span>
      </div>
    `;
  }).join("");
}

function renderDashboard() {
  const responses = readStorage(STORAGE_SURVEYS);
  const feedback = readStorage(STORAGE_FEEDBACK);
  const total = responses.length;

  $("kpiTotal").textContent = total;

  if (!total) {
    $("kpiBudget").textContent = "--";
    $("kpiSkipping").textContent = "--";
    $("kpiAvailability").textContent = "--";
    $("emptyDashboard").classList.remove("hidden");
    $("dashboardCharts").classList.add("hidden");
  } else {
    $("emptyDashboard").classList.add("hidden");
    $("dashboardCharts").classList.remove("hidden");

    const budgetIssues = responses.filter(item =>
      ["Sometimes", "Rarely", "Never"].includes(item.budgetSufficient)
    ).length;

    const skippingIssues = responses.filter(item =>
      ["Sometimes", "Often", "Very often"].includes(item.mealSkipping)
    ).length;

    const availabilityIssues = responses.filter(item =>
      ["Difficult", "Very difficult"].includes(item.healthyAvailability)
    ).length;

    $("kpiBudget").textContent = percentage(budgetIssues, total);
    $("kpiSkipping").textContent = percentage(skippingIssues, total);
    $("kpiAvailability").textContent = percentage(availabilityIssues, total);

    renderBarChart("budgetChart", countValues(responses, "budgetSufficient"));
    renderBarChart("skippingChart", countValues(responses, "mealSkipping"));
    renderBarChart("availabilityChart", countValues(responses, "healthyAvailability"));
    renderBarChart("barriersChart", countArrayValues(responses, "foodBarriers"));
    renderBarChart("foodGroupsChart", countArrayValues(responses, "foodGroups"));
    renderBarChart("wellbeingChart", countValues(responses, "wellbeing"));
  }

  const feedbackContainer = $("feedbackSummary");

  if (!feedback.length) {
    feedbackContainer.innerHTML = `<p>No feedback submissions yet.</p>`;
  } else {
    feedbackContainer.innerHTML = feedback.slice(-15).reverse().map(item => `
      <article class="feedback-item">
        <strong>${escapeHTML(item.feature)} • Rating ${item.rating}/5</strong>
        <p>${escapeHTML(item.comments)}</p>
        <p class="muted">Budget / availability match: ${escapeHTML(item.budgetMatch)}</p>
      </article>
    `).join("");
  }
}

$("refreshDashboard").addEventListener("click", renderDashboard);

/* =========================================
   EXPORT LOCAL DATA TO CSV
========================================= */

function csvEscape(value) {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return '"' + text.replace(/"/g, '""') + '"';
}

$("exportData").addEventListener("click", () => {
  const responses = readStorage(STORAGE_SURVEYS);

  if (!responses.length) {
    alert("There are no survey responses to export yet.");
    return;
  }

  const headers = [
    "Date",
    "Age Range",
    "Student Type",
    "Living Arrangement",
    "Budget Range",
    "Budget Sufficiency",
    "Healthy Food Availability",
    "Meal Skipping",
    "Food Barriers",
    "Foods Difficult to Afford",
    "Wellbeing",
    "Food Concern",
    "Feature Request"
  ];

  const rows = responses.map(item => [
    item.date,
    item.ageRange,
    item.studentType,
    item.livingStatus,
    item.budgetRange,
    item.budgetSufficient,
    item.healthyAvailability,
    item.mealSkipping,
    item.foodBarriers,
    item.foodGroups,
    item.wellbeing,
    item.foodConcern,
    item.featureRequest
  ]);

  const csv = [
    headers.map(csvEscape).join(","),
    ...rows.map(row => row.map(csvEscape).join(","))
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "nutriaccess_student_survey_demo.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

/* =========================================
   INITIALIZE
========================================= */

renderFoods();
renderDashboard();
