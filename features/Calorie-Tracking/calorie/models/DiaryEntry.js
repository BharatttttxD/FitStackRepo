const crypto = require("crypto");

let entries = [];

class DiaryEntry {
  static findAll(date) {
    if (date) {
      return entries.filter((e) => e.date && e.date.startsWith(date));
    }
    return entries;
  }

  static create(data) {
    const { foodName, quantity, unit, date, calories, protein, carbs, fat, mealType } = data;
    const newEntry = {
      _id: crypto.randomUUID(),
      foodName,
      quantity,
      unit,
      date: date || new Date().toISOString(),
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      mealType: mealType || "snack",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    entries.push(newEntry);
    return newEntry;
  }

  static update(id, data) {
    const index = entries.findIndex((e) => e._id === id);
    if (index === -1) return null;
    entries[index] = { ...entries[index], ...data, updatedAt: new Date().toISOString() };
    return entries[index];
  }

  static delete(id) {
    const initialLength = entries.length;
    entries = entries.filter((e) => e._id !== id);
    return entries.length !== initialLength;
  }
}

module.exports = DiaryEntry;
