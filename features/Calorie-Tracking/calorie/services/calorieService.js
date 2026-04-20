const axios = require("axios");

const API_KEY = process.env.USDA_API_KEY;

const getNutrientValue = (nutrients, names) => {
  for (let name of names) {
    const nutrient = nutrients.find((n) =>
      n.nutrientName?.toLowerCase().includes(name.toLowerCase())
    );
    if (nutrient) return nutrient.value;
  }
  return 0;
};

exports.searchFood = async (query, grams = 100) => {
  if (!API_KEY) throw new Error("API KEY MISSING in .env");

  const response = await axios.get(
    "https://api.nal.usda.gov/fdc/v1/foods/search",
    {
      params: { query, pageSize: 5, api_key: API_KEY },
      timeout: 5000,
    }
  );

  const foods = response.data.foods;
  if (!foods || foods.length === 0) return [];

  return foods.map((food) => {
    const nutrients = food.foodNutrients || [];
    const factor = grams / 100;
    return {
      name: food.description,
      grams: grams,
      calories: +(getNutrientValue(nutrients, ["energy"]) * factor).toFixed(2),
      protein: +(getNutrientValue(nutrients, ["protein"]) * factor).toFixed(2),
      carbs: +(getNutrientValue(nutrients, ["carbohydrate"]) * factor).toFixed(2),
      fat: +(getNutrientValue(nutrients, ["fat", "lipid"]) * factor).toFixed(2),
    };
  });
};
