const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SEASONS = ["summer", "fall", "winter", "spring"];
const LIBRARY_SEASON_ORDER = ["summer", "fall", "winter", "spring"];

const DEFAULT_CATEGORIES = {
  breakfast: [
    { id: "quick", label: "Quick Start" },
    { id: "protein", label: "Protein-Packed" },
    { id: "makeahead", label: "Make-Ahead" },
    { id: "sweet", label: "Sweet" },
    { id: "savory", label: "Savory" },
  ],
  lunch: [
    { id: "salad", label: "Salads & Bowls" },
    { id: "sandwich", label: "Sandwiches & Wraps" },
    { id: "soup", label: "Soups" },
    { id: "leftovers", label: "Leftovers Remix" },
    { id: "onepot", label: "One-Pot" },
  ],
  dinner: [
    { id: "pasta", label: "Pasta" },
    { id: "stirfry", label: "Stir Fry" },
    { id: "curry", label: "Curries" },
    { id: "sheetpan", label: "Sheet Pan" },
    { id: "grill", label: "Grill" },
    { id: "stew", label: "Stews" },
    { id: "tacos", label: "Tacos" },
    { id: "ricebowl", label: "Rice Bowls" },
    { id: "seafood", label: "Seafood" },
    { id: "vegetarian", label: "Vegetarian" },
  ],
};

function i(name, qty, unit, staple = false) {
  return { name, qty, unit, staple };
}

const ALL_OPTION = "__all__";
const QUANTITY_MODES = [
  { value: "exact", label: "Exact amount" },
  { value: "to_taste", label: "To taste" },
  { value: "as_needed", label: "As needed" },
  { value: "optional", label: "Optional" },
];
const QUANTITY_MODE_LABEL = Object.fromEntries(QUANTITY_MODES.map((mode) => [mode.value, mode.label]));
const NON_PLURAL_UNITS = new Set(["g", "kg", "ml", "l", "lb", "oz"]);

const INGREDIENT_DEFINITIONS = [
  { name: "Apples", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Apricots", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Asparagus", units: ["bunch", "g"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Avocado", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Baby bok choy", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Baby spinach", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Bacon", units: ["slice", "lb", "g"], defaultUnit: "slice", qtyStep: 1 },
  { name: "Baguette", units: ["count", "slice"], defaultUnit: "count", qtyStep: 1 },
  { name: "Bagels", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Baking powder", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Baking soda", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Bananas", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Barley", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Basil", units: ["bunch", "tbsp"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Basmati rice", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Bay leaves", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Beef", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Beef broth", units: ["cup", "ml", "l"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Beef steak", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Bell pepper", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Berries", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Black beans", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Black pepper", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Blueberries", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Bread", units: ["slice", "loaf"], defaultUnit: "slice", qtyStep: 1 },
  { name: "Broccoli", units: ["head", "cup", "g"], defaultUnit: "head", qtyStep: 1 },
  { name: "Brown rice", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Brussels sprouts", units: ["lb", "g", "cup"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Bulgur", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Butter", units: ["tbsp", "g"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Butternut squash", units: ["count", "lb", "g"], defaultUnit: "count", qtyStep: 1 },
  { name: "Cabbage", units: ["head", "cup"], defaultUnit: "head", qtyStep: 1 },
  { name: "Canola oil", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Cannellini beans", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Carrots", units: ["count", "cup", "g"], defaultUnit: "count", qtyStep: 1 },
  { name: "Cauliflower", units: ["head", "cup", "g"], defaultUnit: "head", qtyStep: 1 },
  { name: "Celery", units: ["stalk", "cup"], defaultUnit: "stalk", qtyStep: 1 },
  { name: "Cheddar", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Cherry tomatoes", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Chicken breast", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Chicken broth", units: ["cup", "ml", "l"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Chicken thighs", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Chickpeas", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Chia seeds", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Chili powder", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Cilantro", units: ["bunch", "tbsp"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Cinnamon", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Cod", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Coconut milk", units: ["can", "cup", "ml"], defaultUnit: "can", qtyStep: 1 },
  { name: "Corn", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Corn tortillas", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Cottage cheese", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Couscous", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Cream", units: ["cup", "ml"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Crushed tomatoes", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Cucumber", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Cumin", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Diced tomatoes", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Dill", units: ["bunch", "tbsp"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Egg noodles", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Eggplant", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Eggs", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Farro", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Fennel", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Feta", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Flour", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Flour tortillas", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Frozen peas", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Garlic", units: ["clove"], defaultUnit: "clove", qtyStep: 1 },
  { name: "Ginger", units: ["tbsp", "g"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Granola", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Grapes", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Greek yogurt", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Green beans", units: ["lb", "g", "cup"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Green onions", units: ["bunch", "cup"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Ground beef", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Ground chicken", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Ground turkey", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Honey", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Hummus", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Jasmine rice", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Kidney beans", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Kale", units: ["bunch", "cup"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Lemon", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Lentils", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Lettuce", units: ["head", "cup"], defaultUnit: "head", qtyStep: 1 },
  { name: "Lime", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Maple syrup", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Mayonnaise", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Milk", units: ["cup", "ml", "l"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Mushrooms", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Mozzarella", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Nutmeg", units: ["tsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Oat flour", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Olive oil", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Onion", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Orange", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Orzo", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Oregano", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Paprika", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Parmesan", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Parsley", units: ["bunch", "tbsp"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Pasta", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Peanut butter", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Penne", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Peppers", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Pineapple", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Pita", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Pork loin", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Pork chops", units: ["count", "lb"], defaultUnit: "count", qtyStep: 1 },
  { name: "Potatoes", units: ["count", "lb", "g"], defaultUnit: "count", qtyStep: 1 },
  { name: "Quinoa", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Radish", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Ramen noodles", units: ["pack", "g"], defaultUnit: "pack", qtyStep: 1 },
  { name: "Red onion", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Rigatoni", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Rolled oats", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Romaine", units: ["head", "cup"], defaultUnit: "head", qtyStep: 1 },
  { name: "Salmon", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Salt", units: ["tsp", "tbsp"], defaultUnit: "tsp", qtyStep: 0.25 },
  { name: "Sausage", units: ["lb", "count"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Scallions", units: ["bunch", "cup"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Sesame oil", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Shrimp", units: ["lb", "g", "count"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Sliced turkey", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Soba noodles", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Soy sauce", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Spaghetti", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Spinach", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Strawberries", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Sugar", units: ["tbsp", "cup", "g"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Sweet potato", units: ["count", "lb", "g"], defaultUnit: "count", qtyStep: 1 },
  { name: "Tahini", units: ["tbsp", "cup"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Tempeh", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Thyme", units: ["bunch", "tsp"], defaultUnit: "bunch", qtyStep: 1 },
  { name: "Tilapia", units: ["lb", "g"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Tofu", units: ["lb", "g", "pack"], defaultUnit: "pack", qtyStep: 1 },
  { name: "Tomato", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Tomato paste", units: ["tbsp", "can"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Tomato sauce", units: ["cup", "can"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Tomatoes", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
  { name: "Tortillas", units: ["count"], defaultUnit: "count", qtyStep: 1 },
  { name: "Turkey sausage", units: ["lb", "count"], defaultUnit: "lb", qtyStep: 0.25 },
  { name: "Tuna", units: ["tin", "g"], defaultUnit: "tin", qtyStep: 1 },
  { name: "Udon noodles", units: ["pack", "g"], defaultUnit: "pack", qtyStep: 1 },
  { name: "Vegetable broth", units: ["cup", "ml", "l"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Vegetable oil", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "Vinegar", units: ["tbsp", "ml"], defaultUnit: "tbsp", qtyStep: 0.25 },
  { name: "White beans", units: ["can", "cup"], defaultUnit: "can", qtyStep: 1 },
  { name: "Whole grain bread", units: ["slice"], defaultUnit: "slice", qtyStep: 1 },
  { name: "Yogurt", units: ["cup", "g"], defaultUnit: "cup", qtyStep: 0.25 },
  { name: "Zucchini", units: ["count", "cup"], defaultUnit: "count", qtyStep: 1 },
];

const GENERIC_INGREDIENT_UNITS = [
  "count",
  "cup",
  "cups",
  "tbsp",
  "tsp",
  "ml",
  "l",
  "g",
  "kg",
  "lb",
  "oz",
  "tin",
  "tins",
  "can",
  "cans",
  "pack",
  "packs",
  "slice",
  "slices",
  "clove",
  "cloves",
  "stalk",
  "stalks",
  "head",
  "bunch",
  "large",
  "small",
];
const INGREDIENT_DEFINITION_BY_NAME = new Map(INGREDIENT_DEFINITIONS.map((definition) => [definition.name.toLowerCase(), definition]));

const breakfastMeals = [
  {
    id: "bf-overnight-oats-berry",
    name: "Berry Overnight Oats",
    type: "breakfast",
    categoryId: "makeahead",
    seasons: ["spring", "summer"],
    ingredients: [i("Rolled oats", 1.5, "cups"), i("Milk", 2, "cups"), i("Berries", 2, "cups"), i("Chia seeds", 2, "tbsp"), i("Honey", 1, "tbsp")],
  },
  {
    id: "bf-egg-spinach-wrap",
    name: "Egg & Spinach Wrap",
    type: "breakfast",
    categoryId: "savory",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Eggs", 6, "count"), i("Spinach", 4, "cups"), i("Tortillas", 4, "count"), i("Cheddar", 1, "cup")],
  },
  {
    id: "bf-yogurt-parfait",
    name: "Greek Yogurt Parfait",
    type: "breakfast",
    categoryId: "quick",
    seasons: ["spring", "summer"],
    ingredients: [i("Greek yogurt", 4, "cups"), i("Granola", 2, "cups"), i("Bananas", 3, "count"), i("Maple syrup", 2, "tbsp")],
  },
  {
    id: "bf-veggie-frittata",
    name: "Veggie Frittata Squares",
    type: "breakfast",
    categoryId: "makeahead",
    seasons: ["spring", "fall", "winter"],
    ingredients: [i("Eggs", 10, "count"), i("Bell pepper", 2, "count"), i("Onion", 1, "count"), i("Milk", 0.5, "cups"), i("Olive oil", 1, "tbsp", true)],
  },
  {
    id: "bf-protein-pancakes",
    name: "Protein Pancakes",
    type: "breakfast",
    categoryId: "protein",
    seasons: ["winter", "spring", "fall"],
    ingredients: [i("Oat flour", 1.5, "cups"), i("Eggs", 4, "count"), i("Cottage cheese", 1, "cup"), i("Baking powder", 1, "tsp", true)],
  },
  {
    id: "bf-avocado-toast",
    name: "Avocado Toast + Egg",
    type: "breakfast",
    categoryId: "quick",
    seasons: ["spring", "summer"],
    ingredients: [i("Sourdough", 8, "slices"), i("Avocado", 4, "count"), i("Eggs", 8, "count"), i("Lemon", 1, "count")],
  },
  {
    id: "bf-banana-oat-muffins",
    name: "Banana Oat Muffins",
    type: "breakfast",
    categoryId: "sweet",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Bananas", 4, "count"), i("Rolled oats", 2, "cups"), i("Eggs", 2, "count"), i("Cinnamon", 1, "tsp", true)],
  },
  {
    id: "bf-turkey-scramble",
    name: "Turkey Sausage Scramble",
    type: "breakfast",
    categoryId: "protein",
    seasons: ["fall", "winter"],
    ingredients: [i("Turkey sausage", 1, "lb"), i("Eggs", 8, "count"), i("Potatoes", 1.5, "lb"), i("Onion", 1, "count")],
  },
  {
    id: "bf-chia-pudding",
    name: "Mango Chia Pudding",
    type: "breakfast",
    categoryId: "sweet",
    seasons: ["summer"],
    ingredients: [i("Chia seeds", 0.75, "cup"), i("Coconut milk", 2, "cups"), i("Mango", 2, "count"), i("Honey", 2, "tbsp")],
  },
  {
    id: "bf-savory-oatmeal",
    name: "Savory Oatmeal Bowl",
    type: "breakfast",
    categoryId: "savory",
    seasons: ["fall", "winter"],
    ingredients: [i("Rolled oats", 2, "cups"), i("Spinach", 3, "cups"), i("Parmesan", 0.5, "cup"), i("Eggs", 4, "count")],
  },
  {
    id: "bf-breakfast-burrito",
    name: "Breakfast Burrito",
    type: "breakfast",
    categoryId: "savory",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Tortillas", 6, "count"), i("Eggs", 8, "count"), i("Black beans", 2, "cups"), i("Salsa", 1, "cup")],
  },
  {
    id: "bf-apple-cinnamon-oats",
    name: "Apple Cinnamon Oats",
    type: "breakfast",
    categoryId: "sweet",
    seasons: ["fall", "winter"],
    ingredients: [i("Rolled oats", 2, "cups"), i("Apples", 3, "count"), i("Milk", 2, "cups"), i("Cinnamon", 1, "tsp", true)],
  },
  {
    id: "bf-cottage-bowl",
    name: "Cottage Cheese Fruit Bowl",
    type: "breakfast",
    categoryId: "protein",
    seasons: ["spring", "summer"],
    ingredients: [i("Cottage cheese", 3, "cups"), i("Pineapple", 2, "cups"), i("Almonds", 0.75, "cup")],
  },
  {
    id: "bf-shakshuka",
    name: "Weeknight Shakshuka",
    type: "breakfast",
    categoryId: "savory",
    seasons: ["winter", "spring", "fall"],
    ingredients: [i("Eggs", 8, "count"), i("Crushed tomatoes", 2, "cups"), i("Bell pepper", 1, "count"), i("Paprika", 1, "tsp", true)],
  },
  {
    id: "bf-peanut-toast",
    name: "Peanut Butter Toast & Fruit",
    type: "breakfast",
    categoryId: "quick",
    seasons: ["spring", "summer", "fall", "winter"],
    ingredients: [i("Whole grain bread", 8, "slices"), i("Peanut butter", 0.75, "cup"), i("Seasonal fruit", 7, "count")],
  },
];

const lunchMeals = [
  {
    id: "lu-chicken-caesar-wrap",
    name: "Chicken Caesar Wrap",
    type: "lunch",
    categoryId: "sandwich",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Chicken breast", 1, "lb"), i("Romaine", 1, "head"), i("Tortillas", 4, "count"), i("Parmesan", 0.5, "cup")],
  },
  {
    id: "lu-lentil-soup",
    name: "Lentil Vegetable Soup",
    type: "lunch",
    categoryId: "soup",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Lentils", 2, "cups"), i("Carrots", 4, "count"), i("Celery", 4, "stalks"), i("Vegetable broth", 6, "cups")],
  },
  {
    id: "lu-salmon-rice-bowl",
    name: "Salmon Rice Bowl",
    type: "lunch",
    categoryId: "salad",
    seasons: ["spring", "summer"],
    ingredients: [i("Salmon", 1, "lb"), i("Rice", 2, "cups"), i("Cucumber", 2, "count"), i("Edamame", 1, "cup")],
  },
  {
    id: "lu-chili-leftovers",
    name: "Leftover Chili Bowl",
    type: "lunch",
    categoryId: "leftovers",
    seasons: ["fall", "winter"],
    ingredients: [i("Cooked chili", 4, "cups"), i("Greek yogurt", 1, "cup"), i("Green onions", 0.5, "cup")],
  },
  {
    id: "lu-pesto-orzo",
    name: "Pesto Orzo One-Pot",
    type: "lunch",
    categoryId: "onepot",
    seasons: ["spring", "summer"],
    ingredients: [i("Orzo", 2, "cups"), i("Pesto", 0.75, "cup"), i("Spinach", 3, "cups"), i("Cherry tomatoes", 2, "cups")],
  },
  {
    id: "lu-tuna-salad-sandwich",
    name: "Tuna Salad Sandwich",
    type: "lunch",
    categoryId: "sandwich",
    seasons: ["spring", "summer", "fall", "winter"],
    ingredients: [i("Tuna", 3, "cans"), i("Whole grain bread", 8, "slices"), i("Celery", 2, "stalks"), i("Mayonnaise", 0.25, "cup", true)],
  },
  {
    id: "lu-tomato-basil-soup",
    name: "Tomato Basil Soup",
    type: "lunch",
    categoryId: "soup",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Tomatoes", 8, "count"), i("Basil", 1, "bunch"), i("Vegetable broth", 4, "cups"), i("Cream", 0.5, "cup")],
  },
  {
    id: "lu-greek-salad",
    name: "Greek Salad Bowl",
    type: "lunch",
    categoryId: "salad",
    seasons: ["spring", "summer"],
    ingredients: [i("Cucumber", 2, "count"), i("Tomatoes", 4, "count"), i("Feta", 1, "cup"), i("Chickpeas", 2, "cups")],
  },
  {
    id: "lu-fried-rice-leftover",
    name: "Leftover Fried Rice",
    type: "lunch",
    categoryId: "leftovers",
    seasons: ["fall", "winter", "spring", "summer"],
    ingredients: [i("Cooked rice", 4, "cups"), i("Eggs", 4, "count"), i("Frozen peas", 1.5, "cups"), i("Soy sauce", 3, "tbsp", true)],
  },
  {
    id: "lu-turkey-chili",
    name: "Turkey Chili Pot",
    type: "lunch",
    categoryId: "onepot",
    seasons: ["fall", "winter"],
    ingredients: [i("Ground turkey", 1, "lb"), i("Kidney beans", 2, "cups"), i("Crushed tomatoes", 2, "cups"), i("Onion", 1, "count")],
  },
  {
    id: "lu-hummus-wrap",
    name: "Hummus Veggie Wrap",
    type: "lunch",
    categoryId: "sandwich",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Tortillas", 4, "count"), i("Hummus", 1, "cup"), i("Bell pepper", 1, "count"), i("Spinach", 2, "cups")],
  },
  {
    id: "lu-chicken-noodle",
    name: "Chicken Noodle Soup",
    type: "lunch",
    categoryId: "soup",
    seasons: ["fall", "winter"],
    ingredients: [i("Chicken breast", 1, "lb"), i("Egg noodles", 2, "cups"), i("Carrots", 3, "count"), i("Chicken broth", 6, "cups")],
  },
  {
    id: "lu-quinoa-power-bowl",
    name: "Quinoa Power Bowl",
    type: "lunch",
    categoryId: "salad",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Quinoa", 2, "cups"), i("Sweet potato", 2, "count"), i("Kale", 4, "cups"), i("Pumpkin seeds", 0.5, "cup")],
  },
  {
    id: "lu-leftover-taco-salad",
    name: "Leftover Taco Salad",
    type: "lunch",
    categoryId: "leftovers",
    seasons: ["spring", "summer", "fall", "winter"],
    ingredients: [i("Leftover taco meat", 2, "cups"), i("Romaine", 1, "head"), i("Black beans", 1, "cup"), i("Corn", 1, "cup")],
  },
  {
    id: "lu-onepot-ramen",
    name: "One-Pot Veggie Ramen",
    type: "lunch",
    categoryId: "onepot",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Ramen noodles", 4, "packs"), i("Mushrooms", 2, "cups"), i("Baby bok choy", 3, "cups"), i("Vegetable broth", 5, "cups")],
  },
  {
    id: "lu-turkey-avocado-sandwich",
    name: "Turkey Avocado Sandwich",
    type: "lunch",
    categoryId: "sandwich",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Sliced turkey", 1, "lb"), i("Avocado", 2, "count"), i("Whole grain bread", 10, "slices"), i("Tomato", 2, "count")],
  },
  {
    id: "lu-minestrone",
    name: "Minestrone Soup",
    type: "lunch",
    categoryId: "soup",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Ditalini pasta", 1.5, "cups"), i("Cannellini beans", 2, "cups"), i("Zucchini", 2, "count"), i("Tomato sauce", 2, "cups")],
  },
  {
    id: "lu-caprese-salad",
    name: "Caprese Grain Salad",
    type: "lunch",
    categoryId: "salad",
    seasons: ["summer", "fall"],
    ingredients: [i("Farro", 2, "cups"), i("Cherry tomatoes", 2, "cups"), i("Mozzarella", 1, "cup"), i("Basil", 1, "bunch")],
  },
  {
    id: "lu-leftover-baked-potato",
    name: "Leftover Loaded Potatoes",
    type: "lunch",
    categoryId: "leftovers",
    seasons: ["fall", "winter"],
    ingredients: [i("Baked potatoes", 4, "count"), i("Shredded cheese", 1, "cup"), i("Cooked broccoli", 2, "cups")],
  },
  {
    id: "lu-onepot-mac",
    name: "One-Pot Broccoli Mac",
    type: "lunch",
    categoryId: "onepot",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Pasta", 2, "cups"), i("Broccoli", 3, "cups"), i("Milk", 2, "cups"), i("Cheddar", 2, "cups")],
  },
  {
    id: "lu-chicken-pita",
    name: "Chicken Pita Pocket",
    type: "lunch",
    categoryId: "sandwich",
    seasons: ["spring", "summer"],
    ingredients: [i("Chicken breast", 1, "lb"), i("Pita", 6, "count"), i("Lettuce", 2, "cups"), i("Tzatziki", 1, "cup")],
  },
  {
    id: "lu-butternut-soup",
    name: "Butternut Squash Soup",
    type: "lunch",
    categoryId: "soup",
    seasons: ["fall", "winter"],
    ingredients: [i("Butternut squash", 1, "large"), i("Vegetable broth", 4, "cups"), i("Onion", 1, "count"), i("Nutmeg", 0.5, "tsp", true)],
  },
  {
    id: "lu-noodle-salad",
    name: "Sesame Noodle Salad",
    type: "lunch",
    categoryId: "salad",
    seasons: ["spring", "summer", "fall"],
    ingredients: [i("Soba noodles", 2, "cups"), i("Cabbage", 3, "cups"), i("Carrots", 3, "count"), i("Sesame oil", 2, "tbsp", true)],
  },
  {
    id: "lu-leftover-soup",
    name: "Leftover Soup Remix",
    type: "lunch",
    categoryId: "leftovers",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Leftover roasted veggies", 3, "cups"), i("Broth", 4, "cups"), i("Beans", 1.5, "cups")],
  },
  {
    id: "lu-onepot-jambalaya",
    name: "One-Pot Chicken Jambalaya",
    type: "lunch",
    categoryId: "onepot",
    seasons: ["fall", "winter", "spring"],
    ingredients: [i("Chicken thighs", 1, "lb"), i("Rice", 2, "cups"), i("Bell pepper", 2, "count"), i("Tomato paste", 2, "tbsp", true)],
  },
];

const dinnerCategoryConfigs = [
  {
    id: "pasta",
    proteins: ["Chicken", "Turkey", "Shrimp", "Sausage", "White Beans"],
    vegetables: ["Broccoli", "Spinach", "Zucchini", "Mushrooms", "Cherry Tomatoes"],
    carbs: ["Penne", "Fusilli", "Rigatoni", "Spaghetti", "Orzo"],
  },
  {
    id: "stirfry",
    proteins: ["Chicken", "Tofu", "Beef", "Shrimp", "Pork"],
    vegetables: ["Snow Peas", "Bell Pepper", "Bok Choy", "Broccoli", "Carrots"],
    carbs: ["Jasmine Rice", "Brown Rice", "Rice Noodles", "Quinoa", "Udon"],
  },
  {
    id: "curry",
    proteins: ["Chicken", "Chickpea", "Tofu", "Lentil", "Turkey"],
    vegetables: ["Cauliflower", "Spinach", "Potato", "Carrot", "Eggplant"],
    carbs: ["Basmati Rice", "Naan", "Brown Rice", "Couscous", "Quinoa"],
  },
  {
    id: "sheetpan",
    proteins: ["Chicken Thighs", "Salmon", "Sausage", "Tofu", "Pork Loin"],
    vegetables: ["Brussels Sprouts", "Sweet Potato", "Green Beans", "Bell Pepper", "Onion"],
    carbs: ["Baby Potatoes", "Wild Rice", "Farro", "Quinoa", "Couscous"],
  },
  {
    id: "grill",
    proteins: ["Chicken", "Steak", "Salmon", "Turkey Burger", "Portobello"],
    vegetables: ["Zucchini", "Corn", "Peppers", "Asparagus", "Mushroom"],
    carbs: ["Potato Wedges", "Rice Pilaf", "Pasta Salad", "Quinoa", "Flatbread"],
  },
  {
    id: "stew",
    proteins: ["Beef", "Chicken", "Lentil", "Turkey", "Chickpea"],
    vegetables: ["Carrots", "Potatoes", "Parsnips", "Peas", "Celery"],
    carbs: ["Barley", "Rice", "Crusty Bread", "Mashed Potatoes", "Polenta"],
  },
  {
    id: "tacos",
    proteins: ["Chicken", "Ground Beef", "Fish", "Black Bean", "Pork"],
    vegetables: ["Cabbage", "Corn", "Tomato", "Pepper", "Onion"],
    carbs: ["Corn Tortillas", "Flour Tortillas", "Cilantro Rice", "Spanish Rice", "Refried Beans"],
  },
  {
    id: "ricebowl",
    proteins: ["Chicken", "Salmon", "Tofu", "Beef", "Shrimp"],
    vegetables: ["Cucumber", "Avocado", "Carrot", "Edamame", "Broccoli"],
    carbs: ["Sushi Rice", "Brown Rice", "Jasmine Rice", "Quinoa", "Cauliflower Rice"],
  },
  {
    id: "seafood",
    proteins: ["Salmon", "Cod", "Shrimp", "Tilapia", "Mussels"],
    vegetables: ["Spinach", "Tomato", "Leek", "Fennel", "Asparagus"],
    carbs: ["Lemon Rice", "Herb Potatoes", "Orzo", "Couscous", "Sourdough"],
  },
  {
    id: "vegetarian",
    proteins: ["Tofu", "Tempeh", "Chickpea", "Lentil", "Black Bean"],
    vegetables: ["Kale", "Mushroom", "Sweet Potato", "Eggplant", "Cauliflower"],
    carbs: ["Brown Rice", "Farro", "Quinoa", "Whole Wheat Pasta", "Polenta"],
  },
];

const seasonPatterns = [
  ["spring", "summer"],
  ["summer", "fall"],
  ["fall", "winter"],
  ["winter", "spring"],
  ["spring", "summer", "fall"],
  ["summer", "fall", "winter"],
  ["fall", "winter", "spring"],
  ["winter", "spring", "summer"],
  ["spring", "fall"],
  ["summer", "winter"],
];

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatSeasonLabel(season) {
  if (season === "fall") {
    return "Autumn";
  }
  return capitalize(season);
}

function dinnerName(categoryId, protein, vegetable, carb) {
  const prefix = DEFAULT_CATEGORIES.dinner.find((c) => c.id === categoryId)?.label || capitalize(categoryId);
  return `${prefix}: ${protein} with ${vegetable} + ${carb}`;
}

function buildDinnerMeals() {
  const meals = [];
  dinnerCategoryConfigs.forEach((config) => {
    for (let index = 0; index < 10; index += 1) {
      const protein = config.proteins[index % config.proteins.length];
      const vegetable = config.vegetables[(index + 1) % config.vegetables.length];
      const carb = config.carbs[(index + 2) % config.carbs.length];
      const id = `dn-${config.id}-${index + 1}`;
      meals.push({
        id,
        name: dinnerName(config.id, protein, vegetable, carb),
        type: "dinner",
        categoryId: config.id,
        seasons: seasonPatterns[index],
        ingredients: [
          i(protein, 1.25, "lb"),
          i(vegetable, 4, "cups"),
          i(carb, 2, "cups"),
          i("Onion", 1, "count"),
          i("Garlic", 4, "cloves"),
          i("Olive oil", 1, "tbsp", true),
          i("Salt", 1, "tsp", true),
          i("Black pepper", 1, "tsp", true),
        ],
      });
    }
  });
  return meals;
}

const dinnerMeals = buildDinnerMeals();
const BASE_MEAL_LIBRARY = [...breakfastMeals, ...lunchMeals, ...dinnerMeals];
const USER_RECIPES_STORAGE_KEY = "normal-meals.user-recipes.v1";
const CATEGORIES_STORAGE_KEY = "normal-meals.categories.v1";
const HIDDEN_RECIPE_IDS_STORAGE_KEY = "normal-meals.hidden-recipe-ids.v1";
const LOCAL_DB_MIGRATION_KEY = "normal-meals.local-to-db-migrated.v1";
const API_STATE_ENDPOINT = "/api/state";

function cloneDefaultCategories() {
  return Object.fromEntries(
    Object.entries(DEFAULT_CATEGORIES).map(([type, categories]) => [type, categories.map((category) => ({ ...category }))]),
  );
}

function getTypeKeys() {
  return Object.keys(DEFAULT_CATEGORIES);
}

function makeCategoryId(label) {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `cat-${slug || Math.random().toString(36).slice(2, 8)}`;
}

function normalizeCategories(rawCategories) {
  const defaults = cloneDefaultCategories();
  if (!rawCategories || typeof rawCategories !== "object") {
    return defaults;
  }

  const normalized = {};
  getTypeKeys().forEach((type) => {
    const source = Array.isArray(rawCategories[type]) ? rawCategories[type] : defaults[type];
    const usedIds = new Set();
    const categories = source
      .map((entry) => {
        const label = String(entry?.label || "").trim();
        if (!label) {
          return null;
        }
        let id = String(entry?.id || "").trim();
        if (!id) {
          id = makeCategoryId(label);
        }
        if (usedIds.has(id)) {
          id = `${id}-${Math.random().toString(36).slice(2, 5)}`;
        }
        usedIds.add(id);
        return { id, label };
      })
      .filter(Boolean);

    normalized[type] = categories.length ? categories : defaults[type];
  });

  return normalized;
}

function loadCategoriesFromStorage() {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) {
      return cloneDefaultCategories();
    }
    return normalizeCategories(JSON.parse(raw));
  } catch (error) {
    return cloneDefaultCategories();
  }
}

function loadHiddenRecipeIdsFromStorage() {
  try {
    const raw = localStorage.getItem(HIDDEN_RECIPE_IDS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((id) => typeof id === "string" && id.trim());
  } catch (error) {
    return [];
  }
}

function makeUserRecipeId() {
  return `usr-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeIngredient(rawIngredient) {
  const name = String(rawIngredient?.name || "").trim();
  if (!name) {
    return null;
  }

  const mode = QUANTITY_MODES.some((entry) => entry.value === rawIngredient?.mode) ? rawIngredient.mode : "exact";
  const qtyNum = Number(rawIngredient?.qty);
  const qty = mode === "exact" ? (Number.isFinite(qtyNum) && qtyNum > 0 ? qtyNum : 1) : 0;
  const unit = mode === "exact" ? (String(rawIngredient?.unit || "count").trim() || "count") : "";
  const staple = Boolean(rawIngredient?.staple);

  return { ...i(name, qty, unit, staple), mode };
}

function normalizeUserRecipe(rawRecipe, categoriesByType) {
  const name = String(rawRecipe?.name || "").trim();
  if (!name) {
    return null;
  }

  const type = Object.prototype.hasOwnProperty.call(categoriesByType, rawRecipe?.type) ? rawRecipe.type : "breakfast";
  const categories = categoriesByType[type];
  const categoryId = categories.some((category) => category.id === rawRecipe?.categoryId) ? rawRecipe.categoryId : categories[0].id;
  const seasons = Array.isArray(rawRecipe?.seasons)
    ? rawRecipe.seasons.filter((season, index, values) => SEASONS.includes(season) && values.indexOf(season) === index)
    : [];
  const normalizedSeasons = seasons.length ? seasons : [...SEASONS];
  const ingredients = Array.isArray(rawRecipe?.ingredients) ? rawRecipe.ingredients.map(normalizeIngredient).filter(Boolean) : [];

  if (!ingredients.length) {
    return null;
  }

  return {
    id: typeof rawRecipe?.id === "string" && rawRecipe.id.trim() ? rawRecipe.id : makeUserRecipeId(),
    source: "user",
    derivedFrom: typeof rawRecipe?.derivedFrom === "string" ? rawRecipe.derivedFrom : "",
    name,
    type,
    categoryId,
    seasons: normalizedSeasons,
    ingredients,
  };
}

function loadUserRecipesFromStorage(categoriesByType) {
  try {
    const raw = localStorage.getItem(USER_RECIPES_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.map((recipe) => normalizeUserRecipe(recipe, categoriesByType)).filter(Boolean);
  } catch (error) {
    return [];
  }
}

const initialCategories = cloneDefaultCategories();

const state = {
  season: "summer",
  weekStart: DAYS[0],
  categories: initialCategories,
  plan: DAYS.map(() => ({
    breakfast: { categoryId: initialCategories.breakfast[0].id, mealId: "", notRequired: false },
    lunch: { categoryId: initialCategories.lunch[0].id, mealId: "", notRequired: false },
    dinner: { categoryId: initialCategories.dinner[0].id, mealId: "", notRequired: false },
  })),
  shoppingToggle: {},
  userRecipes: [],
  hiddenRecipeIds: [],
  editingRecipeId: null,
  editingBaseRecipeId: null,
  expandedRecipeId: null,
};

const plannerBody = document.querySelector("#planner-body");
const weekStartSelect = document.querySelector("#week-start");
const seasonSelect = document.querySelector("#season");
const generateButton = document.querySelector("#generate-list");
const shoppingList = document.querySelector("#shopping-list");
const shoppingSummary = document.querySelector("#shopping-summary");
const copyIncludedButton = document.querySelector("#copy-included");
const copyStatus = document.querySelector("#copy-status");
const libraryType = document.querySelector("#library-type");
const libraryCategory = document.querySelector("#library-category");
const librarySeason = document.querySelector("#library-season");
const libraryList = document.querySelector("#library-list");
const libraryCount = document.querySelector("#library-count");
const categoryList = document.querySelector("#category-list");
const categoryForm = document.querySelector("#category-form");
const categoryTypeSelect = document.querySelector("#category-type");
const newCategoryNameInput = document.querySelector("#new-category-name");
const categoryStatus = document.querySelector("#category-status");
const recipeForm = document.querySelector("#recipe-form");
const recipeFormTitle = document.querySelector("#recipe-form-title");
const recipeFormStatus = document.querySelector("#recipe-form-status");
const recipeIdInput = document.querySelector("#recipe-id");
const recipeNameInput = document.querySelector("#recipe-name");
const recipeTypeSelect = document.querySelector("#recipe-type");
const recipeCategorySelect = document.querySelector("#recipe-category");
const recipeSeasonInputs = [...document.querySelectorAll(".recipe-season")];
const ingredientRows = document.querySelector("#ingredient-rows");
const addIngredientButton = document.querySelector("#add-ingredient");
const resetRecipeButton = document.querySelector("#reset-recipe");
const saveRecipeButton = document.querySelector("#save-recipe");

state.season = seasonSelect?.value || state.season;
state.weekStart = DAYS.includes(weekStartSelect?.value) ? weekStartSelect.value : state.weekStart;

const slotRefs = new Map();
let generateFeedbackTimeout = null;
let apiWriteQueue = Promise.resolve();

function normalizeHiddenRecipeIds(rawIds) {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  return rawIds
    .filter((id) => typeof id === "string" && id.trim())
    .map((id) => id.trim())
    .filter((id, index, values) => values.indexOf(id) === index);
}

function readLocalSnapshot() {
  const categories = loadCategoriesFromStorage();
  const userRecipes = loadUserRecipesFromStorage(categories);
  const hiddenRecipeIds = loadHiddenRecipeIdsFromStorage();
  return { categories, userRecipes, hiddenRecipeIds };
}

function hasLocalSnapshotToMigrate() {
  if (localStorage.getItem(LOCAL_DB_MIGRATION_KEY)) {
    return false;
  }
  return Boolean(
    localStorage.getItem(CATEGORIES_STORAGE_KEY)
    || localStorage.getItem(USER_RECIPES_STORAGE_KEY)
    || localStorage.getItem(HIDDEN_RECIPE_IDS_STORAGE_KEY),
  );
}

function markLocalSnapshotMigrated() {
  try {
    localStorage.setItem(LOCAL_DB_MIGRATION_KEY, "1");
  } catch (error) {
    // Ignore storage failures and keep in-memory state.
  }
}

async function requestApi(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function queueApiWrite(task) {
  apiWriteQueue = apiWriteQueue
    .then(() => task())
    .catch(() => {
      // Keep local fallback active if API write fails.
    });
  return apiWriteQueue;
}

function applyPersistedSnapshot(rawSnapshot) {
  const categories = normalizeCategories(rawSnapshot?.categories);
  const userRecipes = Array.isArray(rawSnapshot?.userRecipes)
    ? rawSnapshot.userRecipes.map((recipe) => normalizeUserRecipe(recipe, categories)).filter(Boolean)
    : [];
  const hiddenRecipeIds = normalizeHiddenRecipeIds(rawSnapshot?.hiddenRecipeIds);

  state.categories = categories;
  state.userRecipes = userRecipes;
  state.hiddenRecipeIds = hiddenRecipeIds;

  state.plan.forEach((daySlots) => {
    ["breakfast", "lunch", "dinner"].forEach((type) => {
      const categoriesForType = getCategories(type);
      if (!categoriesForType.length) {
        daySlots[type].categoryId = "";
        daySlots[type].mealId = "";
        return;
      }
      if (!categoriesForType.some((category) => category.id === daySlots[type].categoryId)) {
        daySlots[type].categoryId = categoriesForType[0].id;
        daySlots[type].mealId = "";
      }
    });
  });
}

async function fetchStateFromApi() {
  const payload = await requestApi(API_STATE_ENDPOINT, { method: "GET" });
  return {
    categories: normalizeCategories(payload?.categories),
    userRecipes: Array.isArray(payload?.userRecipes) ? payload.userRecipes : [],
    hiddenRecipeIds: normalizeHiddenRecipeIds(payload?.hiddenRecipeIds),
  };
}

async function persistSnapshotToApi(snapshot) {
  await requestApi(API_STATE_ENDPOINT, {
    method: "PUT",
    body: JSON.stringify({
      categories: snapshot.categories,
      userRecipes: snapshot.userRecipes,
      hiddenRecipeIds: snapshot.hiddenRecipeIds,
    }),
  });
}

async function hydrateStateFromPersistence() {
  const localSnapshot = readLocalSnapshot();

  try {
    const remoteSnapshot = await fetchStateFromApi();
    if (hasLocalSnapshotToMigrate()) {
      await persistSnapshotToApi(localSnapshot);
      markLocalSnapshotMigrated();
      applyPersistedSnapshot(localSnapshot);
      return;
    }
    applyPersistedSnapshot(remoteSnapshot);
    return;
  } catch (error) {
    // Fall back to local storage when API is unavailable.
  }

  applyPersistedSnapshot(localSnapshot);
}

function saveUserRecipesToStorage() {
  try {
    localStorage.setItem(USER_RECIPES_STORAGE_KEY, JSON.stringify(state.userRecipes));
  } catch (error) {
    // Ignore storage failures and keep in-memory state.
  }

  queueApiWrite(() => requestApi(`${API_STATE_ENDPOINT}/user-recipes`, {
    method: "PUT",
    body: JSON.stringify({ userRecipes: state.userRecipes }),
  }));
}

function saveCategoriesToStorage() {
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(state.categories));
  } catch (error) {
    // Ignore storage failures and keep in-memory state.
  }

  queueApiWrite(() => requestApi(`${API_STATE_ENDPOINT}/categories`, {
    method: "PUT",
    body: JSON.stringify({ categories: state.categories }),
  }));
}

function saveHiddenRecipeIdsToStorage() {
  try {
    localStorage.setItem(HIDDEN_RECIPE_IDS_STORAGE_KEY, JSON.stringify(state.hiddenRecipeIds));
  } catch (error) {
    // Ignore storage failures and keep in-memory state.
  }

  queueApiWrite(() => requestApi(`${API_STATE_ENDPOINT}/hidden-recipes`, {
    method: "PUT",
    body: JSON.stringify({ hiddenRecipeIds: state.hiddenRecipeIds }),
  }));
}

function getCategories(type) {
  return state.categories[type] || [];
}

function getOrderedDays() {
  const startIndex = DAYS.indexOf(state.weekStart);
  if (startIndex < 0) {
    return [...DAYS];
  }
  return [...DAYS.slice(startIndex), ...DAYS.slice(0, startIndex)];
}

function getMealLibrary(options = {}) {
  const includeHidden = Boolean(options.includeHidden);
  const allMeals = [...BASE_MEAL_LIBRARY, ...state.userRecipes];
  if (includeHidden) {
    return allMeals;
  }
  const hiddenSet = new Set(state.hiddenRecipeIds);
  return allMeals.filter((meal) => !hiddenSet.has(meal.id));
}

function getMealById(mealId) {
  return getMealLibrary().find((meal) => meal.id === mealId) || null;
}

function isUserRecipe(meal) {
  return meal.source === "user";
}

function getMeals(type, categoryId) {
  return getMealLibrary().filter((meal) => meal.type === type && meal.categoryId === categoryId);
}

function getMealsForSlot(type, categoryId, season) {
  const allMeals = getMeals(type, categoryId);
  const seasonal = allMeals.filter((meal) => meal.seasons.includes(season));
  const fallback = allMeals.filter((meal) => !meal.seasons.includes(season));
  return [...seasonal, ...fallback];
}

function applySeasonDefaultsToPlan() {
  DAYS.forEach((_, dayIndex) => {
    ["breakfast", "lunch", "dinner"].forEach((type) => {
      ensureSlotSelection(dayIndex, type);
      const slot = state.plan[dayIndex][type];
      const mealOptions = getMealsForSlot(type, slot.categoryId, state.season);
      if (!mealOptions.length) {
        slot.mealId = "";
        return;
      }

      const seasonalDefault = mealOptions.find((meal) => meal.seasons.includes(state.season)) || mealOptions[0];
      const currentMeal = mealOptions.find((meal) => meal.id === slot.mealId);
      if (!currentMeal || !currentMeal.seasons.includes(state.season)) {
        slot.mealId = seasonalDefault.id;
      }
    });
  });
}

function ensureSlotSelection(dayIndex, type) {
  const slot = state.plan[dayIndex][type];
  const categories = getCategories(type);
  if (!categories.length) {
    slot.categoryId = "";
    slot.mealId = "";
    return;
  }
  if (!categories.some((category) => category.id === slot.categoryId)) {
    slot.categoryId = categories[0].id;
    slot.mealId = "";
  }
  const options = getMealsForSlot(type, slot.categoryId, state.season);
  if (!options.length) {
    slot.mealId = "";
    return;
  }
  const existing = options.some((meal) => meal.id === slot.mealId);
  if (!existing) {
    slot.mealId = options[0].id;
  }
}

function renderSlot(dayIndex, type) {
  const key = `${dayIndex}-${type}`;
  const refs = slotRefs.get(key);
  const slot = state.plan[dayIndex][type];
  ensureSlotSelection(dayIndex, type);

  refs.categorySelect.value = slot.categoryId;
  refs.notRequiredCheckbox.checked = Boolean(slot.notRequired);

  const mealOptions = getMealsForSlot(type, slot.categoryId, state.season);
  refs.mealSelect.innerHTML = mealOptions
    .map((meal) => `<option value="${meal.id}">${meal.name}</option>`)
    .join("");

  refs.mealSelect.value = slot.mealId;
  const disabled = Boolean(slot.notRequired);
  refs.categorySelect.disabled = disabled;
  refs.mealSelect.disabled = disabled;
  refs.row.classList.toggle("not-required-row", disabled);
}

function renderPlanner() {
  plannerBody.innerHTML = "";
  slotRefs.clear();
  const orderedDays = getOrderedDays();
  orderedDays.forEach((day, dayIndex) => {
    ["breakfast", "lunch", "dinner"].forEach((type, typeIndex) => {
      const tr = document.createElement("tr");
      tr.className = "plan-row";

      if (typeIndex === 0) {
        const dayCell = document.createElement("td");
        dayCell.className = "day-label";
        dayCell.textContent = day;
        dayCell.rowSpan = 3;
        tr.appendChild(dayCell);
      }

      const notRequiredCell = document.createElement("td");
      notRequiredCell.className = "not-required-cell";
      const notRequiredCheckbox = document.createElement("input");
      notRequiredCheckbox.type = "checkbox";
      notRequiredCheckbox.setAttribute("aria-label", `${day} ${type} not required`);
      notRequiredCell.appendChild(notRequiredCheckbox);
      tr.appendChild(notRequiredCell);

      const td = document.createElement("td");
      const slotDiv = document.createElement("div");
      slotDiv.className = "category-slot";

      const mealTypeLabel = document.createElement("span");
      mealTypeLabel.className = "meal-slot-label-inline";
      mealTypeLabel.textContent = capitalize(type);
      const categorySelect = document.createElement("select");
      categorySelect.className = "category-select";
      categorySelect.innerHTML = getCategories(type)
        .map((c) => `<option value="${c.id}">${c.label}</option>`)
        .join("");
      slotDiv.append(mealTypeLabel, categorySelect);
      td.appendChild(slotDiv);
      tr.appendChild(td);

      const mealTd = document.createElement("td");
      const mealDiv = document.createElement("div");
      mealDiv.className = "slot";
      const mealSelect = document.createElement("select");
      mealSelect.className = "meal-select";
      mealDiv.appendChild(mealSelect);
      mealTd.appendChild(mealDiv);
      tr.appendChild(mealTd);

      const key = `${dayIndex}-${type}`;
      slotRefs.set(key, { categorySelect, mealSelect, notRequiredCheckbox, row: tr });

      categorySelect.addEventListener("change", (event) => {
        state.plan[dayIndex][type].categoryId = event.target.value;
        state.plan[dayIndex][type].mealId = "";
        renderSlot(dayIndex, type);
      });

      mealSelect.addEventListener("change", (event) => {
        state.plan[dayIndex][type].mealId = event.target.value;
      });

      notRequiredCheckbox.addEventListener("change", (event) => {
        state.plan[dayIndex][type].notRequired = Boolean(event.target.checked);
        renderSlot(dayIndex, type);
        renderShoppingList();
      });
      plannerBody.appendChild(tr);
    });
  });

  orderedDays.forEach((_, dayIndex) => {
    ["breakfast", "lunch", "dinner"].forEach((type) => renderSlot(dayIndex, type));
  });
}

function showGenerateButtonFeedback() {
  generateButton.classList.add("is-generated");
  const baseLabel = "OK: Generate Shopping List";
  generateButton.textContent = "Shopping List Updated";
  window.clearTimeout(generateFeedbackTimeout);
  generateFeedbackTimeout = window.setTimeout(() => {
    generateButton.classList.remove("is-generated");
    generateButton.textContent = baseLabel;
  }, 1000);
}

function buildShoppingList() {
  const ingredientMap = new Map();

  state.plan.forEach((daySlots) => {
    ["breakfast", "lunch", "dinner"].forEach((type) => {
      if (daySlots[type].notRequired) {
        return;
      }
      const mealId = daySlots[type].mealId;
      const meal = getMealById(mealId);
      if (!meal) {
        return;
      }
      meal.ingredients.forEach((ingredient) => {
        const mode = ingredient.mode || "exact";
        const key = `${ingredient.name}|${ingredient.unit}|${mode}|${ingredient.staple ? "staple" : "normal"}`;
        if (!ingredientMap.has(key)) {
          ingredientMap.set(key, { ...ingredient, mode });
        } else {
          if (mode === "exact") {
            ingredientMap.get(key).qty += ingredient.qty;
          }
        }
      });
    });
  });

  return [...ingredientMap.values()].sort((a, b) => {
    if (a.staple !== b.staple) {
      return a.staple ? 1 : -1;
    }
    return a.name.localeCompare(b.name);
  });
}

function ingredientKey(item) {
  return `${item.name}|${item.unit}|${item.mode || "exact"}|${item.staple ? "staple" : "normal"}`;
}

function formatQty(quantity) {
  return Number.isInteger(quantity) ? quantity : quantity.toFixed(2).replace(/\.00$/, "");
}

function pluralizeUnit(unit, qty) {
  if (qty === 1 || NON_PLURAL_UNITS.has(unit)) {
    return unit;
  }
  if (unit.endsWith("s")) {
    return unit;
  }
  if (unit.endsWith("ch") || unit.endsWith("sh") || unit.endsWith("x") || unit.endsWith("z")) {
    return `${unit}es`;
  }
  if (unit.endsWith("y") && !/[aeiou]y$/.test(unit)) {
    return `${unit.slice(0, -1)}ies`;
  }
  return `${unit}s`;
}

function toTitleCase(text) {
  return text
    .split(" ")
    .map((part) => (part ? `${part.charAt(0).toUpperCase()}${part.slice(1)}` : part))
    .join(" ");
}

function formatIngredientLine(item) {
  const mode = item.mode || "exact";
  if (mode !== "exact") {
    return `${item.name} (${QUANTITY_MODE_LABEL[mode] || "As needed"})`;
  }
  const qtyNumber = Number(item.qty);
  const qty = formatQty(qtyNumber);
  const unit = String(item.unit || "").trim().toLowerCase();
  if (!unit || unit === "count") {
    return `${item.name} x ${qty}`;
  }
  const unitLabel = toTitleCase(pluralizeUnit(unit, qtyNumber));
  return `${item.name} x ${qty} ${unitLabel}`;
}

function getIncludedShoppingItems(ingredients) {
  return ingredients.filter((item) => {
    const key = ingredientKey(item);
    if (!(key in state.shoppingToggle)) {
      state.shoppingToggle[key] = !item.staple;
    }
    return state.shoppingToggle[key];
  });
}

function renderShoppingList() {
  const ingredients = buildShoppingList();
  shoppingList.innerHTML = "";
  copyStatus.textContent = "";

  if (!ingredients.length) {
    shoppingSummary.textContent = "No meals selected yet.";
    copyIncludedButton.disabled = true;
    return;
  }

  ingredients.forEach((item) => {
    const key = ingredientKey(item);
    if (!(key in state.shoppingToggle)) {
      state.shoppingToggle[key] = !item.staple;
    }
    const included = state.shoppingToggle[key];

    const li = document.createElement("li");
    li.className = `shopping-item ${item.staple ? "staple" : ""} ${included ? "included" : ""}`;

    const text = document.createElement("span");
    text.textContent = formatIngredientLine(item);

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = included ? "Included" : item.staple ? "Add staple" : "Excluded";
    toggleBtn.addEventListener("click", () => {
      state.shoppingToggle[key] = !state.shoppingToggle[key];
      renderShoppingList();
    });

    li.append(text, toggleBtn);
    shoppingList.appendChild(li);
  });

  const includedItems = getIncludedShoppingItems(ingredients);
  const includedCount = includedItems.length;
  copyIncludedButton.disabled = includedCount === 0;

  shoppingSummary.textContent = `${includedCount} items included from ${ingredients.length} total list items.`;
}

function renderLibraryCategories(type) {
  renderCategoryOptions(libraryCategory, type, ALL_OPTION);
  renderCategoryManager();
}

function getCategoryLabel(type, categoryId) {
  const category = getCategories(type).find((entry) => entry.id === categoryId);
  return category?.label || categoryId;
}

function renderCategoryOptions(selectElement, type, selectedCategoryId = ALL_OPTION, options = {}) {
  const includeAll = options.includeAll !== false;
  let entries = [];

  if (type === ALL_OPTION) {
    getTypeKeys().forEach((mealType) => {
      getCategories(mealType).forEach((category) => {
        entries.push({ value: `${mealType}::${category.id}`, label: `${capitalize(mealType)}: ${category.label}` });
      });
    });
  } else {
    entries = getCategories(type).map((category) => ({ value: category.id, label: category.label }));
  }

  const optionsMarkup = [];
  if (includeAll) {
    optionsMarkup.push(`<option value="${ALL_OPTION}">All</option>`);
  }
  optionsMarkup.push(...entries.map((entry) => `<option value="${entry.value}">${entry.label}</option>`));
  selectElement.innerHTML = optionsMarkup.join("");

  const validValues = new Set([...(includeAll ? [ALL_OPTION] : []), ...entries.map((entry) => entry.value)]);
  const fallbackValue = includeAll ? ALL_OPTION : entries[0]?.value || "";
  selectElement.value = validValues.has(selectedCategoryId) ? selectedCategoryId : fallbackValue;
}

function parseLibraryCategorySelection(type, categoryValue) {
  if (categoryValue === ALL_OPTION) {
    return null;
  }
  if (type === ALL_OPTION) {
    const [categoryType, categoryId] = categoryValue.split("::");
    if (!categoryType || !categoryId) {
      return null;
    }
    return { type: categoryType, categoryId };
  }
  return { type, categoryId: categoryValue };
}

function setCategoryStatus(message = "") {
  categoryStatus.textContent = message;
}

function categoryHasRecipes(type, categoryId) {
  return getMealLibrary().some((meal) => meal.type === type && meal.categoryId === categoryId);
}

function renderCategoryManager() {
  const type = categoryTypeSelect.value || "breakfast";
  const categories = getCategories(type);

  categoryList.innerHTML = "";
  categories.forEach((category) => {
    const item = document.createElement("li");
    item.className = "category-item";

    const input = document.createElement("input");
    input.type = "text";
    input.value = category.label;
    input.dataset.id = category.id;

    const renameButton = document.createElement("button");
    renameButton.type = "button";
    renameButton.textContent = "Rename";
    renameButton.addEventListener("click", () => {
      const label = input.value.trim();
      if (!label) {
        setCategoryStatus("Category label is required.");
        return;
      }
      const duplicate = categories.find((entry) => entry.id !== category.id && entry.label.toLowerCase() === label.toLowerCase());
      if (duplicate) {
        setCategoryStatus("That category label already exists for this meal type.");
        return;
      }
      category.label = label;
      saveCategoriesToStorage();
      renderCategoryOptions(libraryCategory, libraryType.value || "breakfast", libraryCategory.value);
      renderCategoryOptions(recipeCategorySelect, recipeTypeSelect.value || type, recipeCategorySelect.value, { includeAll: false });
      renderLibraryList();
      renderPlanner();
      setCategoryStatus("Category renamed.");
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.disabled = categories.length <= 1;
    deleteButton.addEventListener("click", () => {
      if (categories.length <= 1) {
        setCategoryStatus("At least one category is required.");
        return;
      }
      if (categoryHasRecipes(type, category.id)) {
        setCategoryStatus("Cannot delete a category that still has recipes.");
        return;
      }
      state.categories[type] = categories.filter((entry) => entry.id !== category.id);
      const fallbackCategoryId = state.categories[type][0].id;
      state.plan.forEach((daySlots) => {
        if (daySlots[type].categoryId === category.id) {
          daySlots[type].categoryId = fallbackCategoryId;
          daySlots[type].mealId = "";
        }
      });
      saveCategoriesToStorage();
      renderCategoryOptions(libraryCategory, libraryType.value || "breakfast", libraryCategory.value);
      renderCategoryManager();
      renderCategoryOptions(recipeCategorySelect, recipeTypeSelect.value || type, recipeCategorySelect.value, { includeAll: false });
      renderLibraryList();
      renderPlanner();
      renderShoppingList();
      setCategoryStatus("Category deleted.");
    });

    item.append(input, renameButton, deleteButton);
    categoryList.appendChild(item);
  });
}

function setRecipeFormStatus(message = "") {
  recipeFormStatus.textContent = message;
}

function populateUnitOptions(unitSelect, units, selectedUnit = "") {
  unitSelect.innerHTML = units.map((unit) => `<option value="${unit}">${unit}</option>`).join("");
  unitSelect.value = units.includes(selectedUnit) ? selectedUnit : units[0];
}

function getIngredientDefinitionForText(text, allowPrefix = false) {
  const normalized = text.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  const exact = INGREDIENT_DEFINITION_BY_NAME.get(normalized);
  if (exact) {
    return exact;
  }

  if (!allowPrefix) {
    return null;
  }

  const matches = INGREDIENT_DEFINITIONS.filter((definition) => definition.name.toLowerCase().startsWith(normalized));
  if (matches.length === 1) {
    return matches[0];
  }
  return null;
}

function applyIngredientDefinitionToRow(row, ingredientText, selectedUnit = "", allowPrefix = false) {
  const ingredientInput = row.querySelector(".ingredient-name");
  const unitSelect = row.querySelector(".ingredient-unit");
  const qtyInput = row.querySelector(".ingredient-qty");
  const definition = getIngredientDefinitionForText(ingredientText, allowPrefix);

  if (definition) {
    ingredientInput.value = definition.name;
    populateUnitOptions(unitSelect, definition.units, selectedUnit || definition.defaultUnit);
    qtyInput.step = String(definition.qtyStep || 0.25);
    qtyInput.min = definition.qtyStep === 1 ? "1" : "0";
    return;
  }

  populateUnitOptions(unitSelect, GENERIC_INGREDIENT_UNITS, selectedUnit || GENERIC_INGREDIENT_UNITS[0]);
  qtyInput.step = "0.25";
  qtyInput.min = "0";
}

function getIngredientMatches(query, limit = 8) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }
  return INGREDIENT_DEFINITIONS.slice()
    .sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(normalized);
      const bStarts = b.name.toLowerCase().startsWith(normalized);
      if (aStarts !== bStarts) {
        return aStarts ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    })
    .filter((definition) => definition.name.toLowerCase().includes(normalized))
    .slice(0, limit);
}

function applyQuantityModeToRow(row, mode) {
  const qtyInput = row.querySelector(".ingredient-qty");
  const unitSelect = row.querySelector(".ingredient-unit");
  const isExact = mode === "exact";
  qtyInput.disabled = !isExact;
  unitSelect.disabled = !isExact;
}

function createIngredientRow(ingredient = {}) {
  const row = document.createElement("div");
  row.className = "ingredient-row";

  const nameWrap = document.createElement("div");
  nameWrap.className = "ingredient-name-wrap";
  const ingredientInput = document.createElement("input");
  ingredientInput.type = "text";
  ingredientInput.className = "ingredient-name";
  ingredientInput.placeholder = "Ingredient";
  ingredientInput.value = ingredient.name || "";
  const suggestionBox = document.createElement("div");
  suggestionBox.className = "ingredient-suggestions";
  suggestionBox.hidden = true;
  nameWrap.append(ingredientInput, suggestionBox);

  const unitSelect = document.createElement("select");
  unitSelect.className = "ingredient-unit";

  const qtyInput = document.createElement("input");
  qtyInput.type = "number";
  qtyInput.min = "0";
  qtyInput.step = "0.25";
  qtyInput.placeholder = "Qty";
  qtyInput.className = "ingredient-qty";
  qtyInput.value = ingredient.qty ? String(ingredient.qty) : "";

  const modeSelect = document.createElement("select");
  modeSelect.className = "ingredient-mode";
  modeSelect.innerHTML = QUANTITY_MODES.map((mode) => `<option value="${mode.value}">${mode.label}</option>`).join("");
  modeSelect.value = QUANTITY_MODES.some((mode) => mode.value === ingredient.mode) ? ingredient.mode : "exact";

  const stapleLabel = document.createElement("label");
  stapleLabel.className = "staple-toggle";
  const stapleInput = document.createElement("input");
  stapleInput.type = "checkbox";
  stapleInput.className = "ingredient-staple";
  stapleInput.checked = Boolean(ingredient.staple);
  stapleLabel.append(stapleInput, "Staple");

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-ingredient";
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", () => {
    row.remove();
    if (!ingredientRows.children.length) {
      ingredientRows.appendChild(createIngredientRow());
    }
  });

  const renderSuggestions = (query) => {
    const matches = getIngredientMatches(query);
    if (!matches.length && !query.trim()) {
      suggestionBox.hidden = true;
      suggestionBox.innerHTML = "";
      return;
    }

    const suggestionMarkup = [
      ...matches.map((definition) => `<button type="button" data-value="${definition.name}">${definition.name}</button>`),
      `<button type="button" class="is-custom" data-value="__custom__">Not listed - add ingredient</button>`,
    ];
    suggestionBox.innerHTML = suggestionMarkup.join("");
    suggestionBox.hidden = false;
  };

  ingredientInput.addEventListener("input", () => {
    applyIngredientDefinitionToRow(row, ingredientInput.value, unitSelect.value, true);
    renderSuggestions(ingredientInput.value);
  });
  ingredientInput.addEventListener("blur", () => {
    window.setTimeout(() => {
      suggestionBox.hidden = true;
    }, 120);
  });
  ingredientInput.addEventListener("focus", () => {
    renderSuggestions(ingredientInput.value);
  });
  suggestionBox.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) {
      return;
    }
    const value = target.dataset.value || "";
    if (value && value !== "__custom__") {
      ingredientInput.value = value;
    }
    suggestionBox.hidden = true;
    applyIngredientDefinitionToRow(row, ingredientInput.value, unitSelect.value, true);
    ingredientInput.focus();
  });
  modeSelect.addEventListener("change", () => {
    applyQuantityModeToRow(row, modeSelect.value);
  });

  row.append(nameWrap, unitSelect, qtyInput, modeSelect, stapleLabel, removeButton);
  applyIngredientDefinitionToRow(row, ingredientInput.value || INGREDIENT_DEFINITIONS[0].name, ingredient.unit || "", true);
  applyQuantityModeToRow(row, modeSelect.value);
  return row;
}

function setIngredientRows(ingredients) {
  ingredientRows.innerHTML = "";
  if (!ingredients.length) {
    ingredientRows.appendChild(createIngredientRow());
    return;
  }

  ingredients.forEach((ingredient) => {
    ingredientRows.appendChild(createIngredientRow(ingredient));
  });
}

function getSelectedRecipeSeasons() {
  return recipeSeasonInputs.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
}

function collectRecipeIngredients() {
  return [...ingredientRows.querySelectorAll(".ingredient-row")]
    .map((row) => {
      const name = row.querySelector(".ingredient-name").value.trim();
      if (!name) {
        return null;
      }

      const mode = row.querySelector(".ingredient-mode").value;
      const qtyRaw = Number(row.querySelector(".ingredient-qty").value);
      const qty = mode === "exact" ? (Number.isFinite(qtyRaw) && qtyRaw > 0 ? qtyRaw : 1) : 0;
      const unit = mode === "exact" ? (row.querySelector(".ingredient-unit").value.trim() || "count") : "";
      const staple = row.querySelector(".ingredient-staple").checked;

      return { ...i(name, qty, unit, staple), mode };
    })
    .filter(Boolean);
}

function resetRecipeForm(statusMessage = "") {
  state.editingRecipeId = null;
  state.editingBaseRecipeId = null;
  recipeIdInput.value = "";
  recipeNameInput.value = "";

  const defaultType = libraryType.value === ALL_OPTION ? "breakfast" : libraryType.value || "breakfast";
  recipeTypeSelect.value = defaultType;
  renderCategoryOptions(recipeCategorySelect, defaultType, "", { includeAll: false });

  recipeSeasonInputs.forEach((checkbox) => {
    checkbox.checked = true;
  });

  setIngredientRows([]);
  recipeFormTitle.textContent = "Add recipe";
  saveRecipeButton.textContent = "Add";
  setRecipeFormStatus(statusMessage);
}

function startRecipeEdit(recipeId) {
  const recipe = getMealLibrary({ includeHidden: true }).find((item) => item.id === recipeId);
  if (!recipe) {
    return;
  }

  state.editingRecipeId = isUserRecipe(recipe) ? recipe.id : null;
  state.editingBaseRecipeId = isUserRecipe(recipe) ? null : recipe.id;
  recipeIdInput.value = isUserRecipe(recipe) ? recipe.id : "";
  recipeNameInput.value = recipe.name;
  recipeTypeSelect.value = recipe.type;
  renderCategoryOptions(recipeCategorySelect, recipe.type, recipe.categoryId, { includeAll: false });

  recipeSeasonInputs.forEach((checkbox) => {
    checkbox.checked = recipe.seasons.includes(checkbox.value);
  });

  setIngredientRows(recipe.ingredients);
  recipeFormTitle.textContent = isUserRecipe(recipe) ? "Edit recipe" : "Customize recipe";
  saveRecipeButton.textContent = isUserRecipe(recipe) ? "Update" : "Add";
  setRecipeFormStatus(isUserRecipe(recipe) ? "Editing recipe." : "Creating a customized copy.");
  const recipeDetails = recipeForm.closest("details");
  if (recipeDetails) {
    recipeDetails.open = true;
  }
  recipeNameInput.focus();
}

function createLibraryRecipeItem(meal) {
  const item = document.createElement("li");
  item.className = "library-item";

  const head = document.createElement("div");
  head.className = "library-item-head";

  const main = document.createElement("div");
  main.className = "library-item-main";

  const name = document.createElement("span");
  name.className = "library-item-name";
  name.textContent = meal.name;

  const seasonBadges = document.createElement("div");
  seasonBadges.className = "season-badges";
  LIBRARY_SEASON_ORDER.forEach((season) => {
    const badge = document.createElement("span");
    const seasonClass = season === "fall" ? "autumn" : season;
    badge.className = `season-badge ${seasonClass} ${meal.seasons.includes(season) ? "" : "inactive"}`.trim();
    badge.textContent = formatSeasonLabel(season);
    seasonBadges.appendChild(badge);
  });

  main.append(name, seasonBadges);
  head.appendChild(main);

  const actions = document.createElement("div");
  actions.className = "library-item-actions";
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.dataset.action = "edit";
  editButton.dataset.id = meal.id;
  actions.appendChild(editButton);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";
  deleteButton.dataset.id = meal.id;
  actions.appendChild(deleteButton);

  const ingredientButton = document.createElement("button");
  ingredientButton.type = "button";
  ingredientButton.textContent = state.expandedRecipeId === meal.id ? "Hide Ingredients" : "View Ingredients";
  ingredientButton.dataset.action = "toggle-ingredients";
  ingredientButton.dataset.id = meal.id;
  actions.appendChild(ingredientButton);

  head.appendChild(actions);
  item.appendChild(head);

  if (state.expandedRecipeId === meal.id) {
    const ingredients = document.createElement("div");
    ingredients.className = "library-ingredients";
    ingredients.innerHTML = `<ul>${meal.ingredients
      .map((ingredient) => `<li>${formatQty(ingredient.qty)} ${ingredient.unit} ${ingredient.name}</li>`)
      .join("")}</ul>`;
    item.appendChild(ingredients);
  }

  return item;
}

function renderLibraryList() {
  const type = libraryType.value;
  const categoryValue = libraryCategory.value;
  const seasonValue = librarySeason.value;
  const categoryFilter = parseLibraryCategorySelection(type, categoryValue);

  let meals = getMealLibrary();
  if (type !== ALL_OPTION) {
    meals = meals.filter((meal) => meal.type === type);
  }
  if (categoryFilter) {
    meals = meals.filter((meal) => meal.type === categoryFilter.type && meal.categoryId === categoryFilter.categoryId);
  }
  if (seasonValue !== ALL_OPTION) {
    meals = meals.filter((meal) => meal.seasons.includes(seasonValue));
  }
  meals.sort((a, b) => a.name.localeCompare(b.name));

  libraryList.innerHTML = "";
  if (!meals.length) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "library-empty";
    emptyItem.textContent = "No recipes in this category yet.";
    libraryList.appendChild(emptyItem);
  } else {
    if (type === ALL_OPTION && categoryValue === ALL_OPTION) {
      getTypeKeys().forEach((mealType) => {
        const typeMeals = meals.filter((meal) => meal.type === mealType);
        if (!typeMeals.length) {
          return;
        }

        const typeHeader = document.createElement("li");
        typeHeader.className = "library-type-divider";
        typeHeader.textContent = capitalize(mealType);
        libraryList.appendChild(typeHeader);

        if (mealType === "dinner") {
          getCategories("dinner").forEach((category) => {
            const dinnerCategoryMeals = typeMeals.filter((meal) => meal.categoryId === category.id);
            if (!dinnerCategoryMeals.length) {
              return;
            }
            const categoryHeader = document.createElement("li");
            categoryHeader.className = "library-dinner-category-divider";
            categoryHeader.textContent = category.label;
            libraryList.appendChild(categoryHeader);
            dinnerCategoryMeals.forEach((meal) => libraryList.appendChild(createLibraryRecipeItem(meal)));
          });
        } else {
          typeMeals.forEach((meal) => libraryList.appendChild(createLibraryRecipeItem(meal)));
        }
      });
    } else {
      meals.forEach((meal) => libraryList.appendChild(createLibraryRecipeItem(meal)));
    }
  }

  const allMeals = getMealLibrary();
  const breakfastCount = allMeals.filter((meal) => meal.type === "breakfast").length;
  const lunchCount = allMeals.filter((meal) => meal.type === "lunch").length;
  const dinnerCount = allMeals.filter((meal) => meal.type === "dinner").length;
  libraryCount.textContent = `${breakfastCount} breakfast / ${lunchCount} lunch / ${dinnerCount} dinner options`;
}

function refreshViewsAfterRecipeChange() {
  renderPlanner();
  renderCategoryManager();
  renderLibraryList();
  renderShoppingList();
}

function submitRecipeForm(event) {
  event.preventDefault();

  const name = recipeNameInput.value.trim();
  if (!name) {
    setRecipeFormStatus("Recipe name is required.");
    return;
  }

  const type = recipeTypeSelect.value;
  const categoryId = recipeCategorySelect.value;
  const seasons = getSelectedRecipeSeasons();
  if (!seasons.length) {
    setRecipeFormStatus("Choose at least one season.");
    return;
  }

  const ingredients = collectRecipeIngredients();
  if (!ingredients.length) {
    setRecipeFormStatus("Add at least one ingredient.");
    return;
  }

  const recipePayload = normalizeUserRecipe({
    id: state.editingRecipeId || makeUserRecipeId(),
    source: "user",
    derivedFrom: state.editingBaseRecipeId || "",
    name,
    type,
    categoryId,
    seasons,
    ingredients,
  }, state.categories);

  if (!recipePayload) {
    setRecipeFormStatus("Recipe data is invalid.");
    return;
  }

  if (state.editingRecipeId) {
    state.userRecipes = state.userRecipes.map((recipe) => (recipe.id === state.editingRecipeId ? recipePayload : recipe));
    saveUserRecipesToStorage();
    resetRecipeForm("Recipe updated.");
  } else {
    state.userRecipes = [...state.userRecipes, recipePayload];
    if (state.editingBaseRecipeId && !state.hiddenRecipeIds.includes(state.editingBaseRecipeId)) {
      state.hiddenRecipeIds = [...state.hiddenRecipeIds, state.editingBaseRecipeId];
      saveHiddenRecipeIdsToStorage();
    }
    saveUserRecipesToStorage();
    resetRecipeForm(state.editingBaseRecipeId ? "Customized recipe added." : "Recipe added.");
  }

  refreshViewsAfterRecipeChange();
}

function deleteRecipe(recipeId) {
  const recipe = getMealLibrary({ includeHidden: true }).find((item) => item.id === recipeId);
  if (!recipe) {
    return;
  }

  const prompt = isUserRecipe(recipe)
    ? `Delete custom recipe "${recipe.name}"?`
    : `Delete built-in recipe "${recipe.name}" from your library on this device?`;
  const confirmed = window.confirm(prompt);
  if (!confirmed) {
    return;
  }

  if (isUserRecipe(recipe)) {
    state.userRecipes = state.userRecipes.filter((item) => item.id !== recipeId);
    saveUserRecipesToStorage();
    if (recipe.derivedFrom) {
      state.hiddenRecipeIds = state.hiddenRecipeIds.filter((id) => id !== recipe.derivedFrom);
      saveHiddenRecipeIdsToStorage();
    }
  } else if (!state.hiddenRecipeIds.includes(recipeId)) {
    state.hiddenRecipeIds = [...state.hiddenRecipeIds, recipeId];
    saveHiddenRecipeIdsToStorage();
  }

  if (state.editingRecipeId === recipeId) {
    resetRecipeForm("Recipe deleted.");
  } else {
    setRecipeFormStatus("Recipe deleted.");
  }
  if (state.expandedRecipeId === recipeId) {
    state.expandedRecipeId = null;
  }

  refreshViewsAfterRecipeChange();
}

function initializeLibraryControls() {
  libraryType.innerHTML = [`<option value="${ALL_OPTION}">All</option>`, ...getTypeKeys()
    .map((type) => `<option value="${type}">${capitalize(type)}</option>`)
    ]
    .join("");
  libraryType.value = ALL_OPTION;
  librarySeason.innerHTML = [`<option value="${ALL_OPTION}">All</option>`, ...SEASONS.map((season) => `<option value="${season}">${formatSeasonLabel(season)}</option>`)].join("");
  librarySeason.value = ALL_OPTION;

  categoryTypeSelect.innerHTML = getTypeKeys()
    .map((type) => `<option value="${type}">${capitalize(type)}</option>`)
    .join("");
  categoryTypeSelect.value = "breakfast";

  renderLibraryCategories(ALL_OPTION);
  renderLibraryList();

  libraryType.addEventListener("change", (event) => {
    state.expandedRecipeId = null;
    renderLibraryCategories(event.target.value);
    renderLibraryList();
    setCategoryStatus("");
  });

  libraryCategory.addEventListener("change", () => {
    state.expandedRecipeId = null;
    renderLibraryList();
  });
  librarySeason.addEventListener("change", () => {
    state.expandedRecipeId = null;
    renderLibraryList();
  });
  categoryTypeSelect.addEventListener("change", () => {
    renderCategoryManager();
    setCategoryStatus("");
  });
  libraryList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const button = target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const recipeId = button.dataset.id;
    if (!recipeId) {
      return;
    }

    if (button.dataset.action === "edit") {
      startRecipeEdit(recipeId);
    }

    if (button.dataset.action === "delete") {
      deleteRecipe(recipeId);
    }

    if (button.dataset.action === "toggle-ingredients") {
      state.expandedRecipeId = state.expandedRecipeId === recipeId ? null : recipeId;
      renderLibraryList();
    }
  });

  categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = categoryTypeSelect.value || "breakfast";
    const label = newCategoryNameInput.value.trim();
    if (!label) {
      setCategoryStatus("Category label is required.");
      return;
    }

    const categories = getCategories(type);
    const duplicate = categories.find((entry) => entry.label.toLowerCase() === label.toLowerCase());
    if (duplicate) {
      setCategoryStatus("That category label already exists for this meal type.");
      return;
    }

    const newCategory = { id: makeCategoryId(label), label };
    state.categories[type] = [...categories, newCategory];
    saveCategoriesToStorage();
    newCategoryNameInput.value = "";
    renderCategoryManager();
    renderCategoryOptions(libraryCategory, libraryType.value || "breakfast", libraryCategory.value);
    renderCategoryOptions(recipeCategorySelect, recipeTypeSelect.value || type, recipeCategorySelect.value, { includeAll: false });
    renderLibraryList();
    renderPlanner();
    setCategoryStatus("Category added.");
  });
}

function initializeRecipeForm() {
  recipeTypeSelect.innerHTML = getTypeKeys()
    .map((type) => `<option value="${type}">${capitalize(type)}</option>`)
    .join("");

  recipeTypeSelect.addEventListener("change", (event) => {
    renderCategoryOptions(recipeCategorySelect, event.target.value, "", { includeAll: false });
  });

  addIngredientButton.addEventListener("click", () => {
    ingredientRows.appendChild(createIngredientRow());
  });

  recipeForm.addEventListener("submit", submitRecipeForm);
  resetRecipeButton.addEventListener("click", () => {
    resetRecipeForm();
  });

  resetRecipeForm();
}

seasonSelect.addEventListener("change", (event) => {
  state.season = event.target.value;
  applySeasonDefaultsToPlan();
  renderPlanner();
  renderShoppingList();
});

weekStartSelect?.addEventListener("change", (event) => {
  if (!DAYS.includes(event.target.value)) {
    return;
  }
  state.weekStart = event.target.value;
  renderPlanner();
});

generateButton.addEventListener("click", () => {
  renderShoppingList();
  showGenerateButtonFeedback();
});
copyIncludedButton.addEventListener("click", async () => {
  const ingredients = buildShoppingList();
  const includedItems = getIncludedShoppingItems(ingredients);
  if (!includedItems.length) {
    copyStatus.textContent = "No included items to copy.";
    return;
  }

  const text = includedItems
    .map((item) => formatIngredientLine(item))
    .join("\n");

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    copyStatus.textContent = `Copied ${includedItems.length} items.`;
  } catch (error) {
    copyStatus.textContent = "Copy failed. Please copy manually.";
  }
});

async function bootstrapApp() {
  await hydrateStateFromPersistence();
  initializeLibraryControls();
  initializeRecipeForm();
  applySeasonDefaultsToPlan();
  renderPlanner();
  renderShoppingList();
}

bootstrapApp();
