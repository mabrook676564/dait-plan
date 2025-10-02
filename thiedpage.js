
const mealPlans = {
  loss: [
    ["Breakfast", "Oats & fruit", "Low-fat yogurt", "Egg whites", "Fruit salad", "Green smoothie", "Apple slices"],
    ["Lunch", "Grilled chicken salad", "Quinoa and veggies", "Veg soup", "Fish & green salad", "Lean beef bowl", "Grilled tofu"],
    ["Dinner", "Veg stir fry", "Chicken breast salad", "Baked salmon", "Mixed veggie bowl", "Lentil curry", "Spinach soup"],
    ["Snack", "Carrot sticks", "Berries", "Rice cakes", "Cucumber", "Nuts (small)", "Hummus"]
  ],
  gain: [
    ["Breakfast", "Peanut butter toast", "Scrambled eggs & cheese", "Protein shake", "Whole grain cereal", "Avocado toast", "Banana pancakes"],
    ["Lunch", "Chicken wrap", "Beef burrito", "Paneer curry", "Salmon brown rice", "Egg fried rice", "Turkey sub"],
    ["Dinner", "Creamy pasta", "Chickpea stew", "Grilled steak", "Prawn risotto", "Butter chicken", "Soy chili"],
    ["Snack", "Trail mix", "Greek yogurt", "Granola bar", "Fruit smoothie", "Nut butter", "Cheese cubes"]
  ],
  neutral: [
    ["Breakfast", "Greek yogurt w/ fruit", "Veg omelette", "Avocado toast", "Smoothie bowl", "Oats", "Fresh fruit"],
    ["Lunch", "Chicken salad", "Paneer salad", "Baked salmon & veg", "Chickpea bowl", "Soup", "Veg wrap"],
    ["Dinner", "Salad on salad", "Apple slices w/ almond butter", "Veg stir fry", "Chicken steak", "Lentil soup", "Grilled fish"],
    ["Snack", "", "", "", "", "", ""]
  ]
};

const recipesData = {
  loss: [
    { img: "images/top-view-tasty-salad-with-vegetables_23-2148515491.jpg", name: "Green Salad" },
    { img: "images/bowl-with-berries-fruits.jpg", name: "Oats Fruit Bowl" },
    { img: "images/homemade-muesli-bowl-oat-granola-with-yogurt-fresh-blueberries-mulberry-strawberries-kiwi-mint-nuts-board-healthy-breakfast-copy-space-healthy-breakfast-concept-clean-eating.jpg", name: "Low-fat Yogurt Parfait" }
  ],
  gain: [
    { img: "images/240_F_1416368642_ncsUg4tvyMeaH8PdZbNYQb3PSyneTNmQ.jpg", name: "Egg & Cheese Wrap" },
    { img: "images/4d34d712f5444ea061e58663b28cd4b6.jpg", name: "Peanut Butter Toast" },
    { img: "images/f535730aba9397bdb4340cd42b3034a8.jpg", name: "Granola Yogurt Bowl" }
  ],
  neutral: [
    { img: "images/f712998fa71e0cef732059bc4e287803.jpg", name: "Quinoa Salad" },
    { img: "images/5ad424334ef378539233f46bda483790.jpg", name: "Avocado Toast" },
    { img: "images/528072e20fb29fdeef680cd2fe23919b.jpg", name: "Chia Pudding" }
  ]
};

function renderMeals(goal) {
  const tbody = document.querySelector('#meal-table tbody');
  tbody.innerHTML = "";
  mealPlans[goal].forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row[0]}</td>` + row.slice(1).map(meal => `<td>${meal}</td>`).join('');
    tbody.appendChild(tr);
  });
}

function renderRecipes(goal) {
  const recipesDiv = document.getElementById('recipes');
  recipesDiv.innerHTML = "";
  recipesData[goal].forEach(rec => {
    const card = document.createElement('div');
    card.className = "recipe-card";
    card.innerHTML = `<img src="${rec.img}" alt="${rec.name}"><span class="recipe-name">${rec.name}</span>`;
    recipesDiv.appendChild(card);
  });
}

// Update table and recipes on goal change
const goalSelect = document.getElementById('goal');
function updateAll() {
  const goal = goalSelect.value;
  renderMeals(goal);
  renderRecipes(goal);
}
goalSelect.addEventListener('change', updateAll);

// Initial render
updateAll();
