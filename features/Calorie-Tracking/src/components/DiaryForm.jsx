import { useState, useEffect } from "react";
import { useDiary } from "../context/DiaryContext";
import * as api from "../services/diaryApi";
import "../styles/DiaryForm.css";

/* ────────────────────────────────────────── */
const UNITS = ["g","kg","ml","L","cup","tbsp","tsp","piece","bowl","plate","slice"];

const MEAL_TYPES = [
  { key: "breakfast", label: "Breakfast", icon: "🌅" },
  { key: "lunch",     label: "Lunch",     icon: "☀️"  },
  { key: "snacks",    label: "Snacks",    icon: "🍪"  },
  { key: "dinner",    label: "Dinner",    icon: "🌙"  },
];

const FOOD_EMOJIS = {
  rice:"🍚", chicken:"🍗", dal:"🫘", roti:"🫓", bread:"🍞",
  egg:"🥚", milk:"🥛", banana:"🍌", apple:"🍎", salad:"🥗",
  pasta:"🍝", pizza:"🍕", burger:"🍔", soup:"🍲", fish:"🐟",
  paneer:"🧀", idli:"🫓", dosa:"🥞", biryani:"🍛", curry:"🍛",
  sandwich:"🥪", noodles:"🍜", coffee:"☕", tea:"🍵", juice:"🧃",
  default:"🍽️",
};

function getFoodEmoji(name = "") {
  const lower = name.toLowerCase();
  for (const [key, emoji] of Object.entries(FOOD_EMOJIS)) {
    if (lower.includes(key)) return emoji;
  }
  return FOOD_EMOJIS.default;
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

const EMPTY = { 
  foodName: "", quantity: 100, unit: "g", date: getTodayDate(), mealType: "breakfast",
  calories: 0, protein: 0, carbs: 0, fat: 0 
};

/* ────────────────────────────────────────── */
export default function DiaryForm() {
  const { addEntry, editEntry, editItem, clearEdit, entries, loading } = useDiary();

  const [form,    setForm]    = useState(EMPTY);
  const [errors,  setErrors]  = useState({});
  const [success, setSuccess] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  /* Populate form when editing */
  useEffect(() => {
    if (editItem) {
      setForm({
        foodName: editItem.foodName  ?? "",
        quantity: editItem.quantity  ?? 100,
        unit:     editItem.unit      ?? "g",
        date:     editItem.date?.slice(0, 10) ?? getTodayDate(),
        mealType: editItem.mealType  ?? "breakfast",
        calories: editItem.calories  ?? 0,
        protein:  editItem.protein   ?? 0,
        carbs:    editItem.carbs     ?? 0,
        fat:      editItem.fat       ?? 0,
      });
      setErrors({});
      setSuccess(false);
    } else {
      setForm(EMPTY);
    }
  }, [editItem]);

  /* Validation */
  const validate = () => {
    const e = {};
    if (!form.foodName.trim())
      e.foodName = "Food name is required.";
    if (!form.quantity || isNaN(+form.quantity) || +form.quantity <= 0)
      e.quantity = "Enter a valid quantity.";
    if (!form.date)
      e.date = "Date is required.";
    if (!form.mealType)
      e.mealType = "Select a meal type.";
    return e;
  };

  const handleChange = (field) => (ev) => {
    setForm((prev) => ({ ...prev, [field]: ev.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleMealType = (key) => {
    setForm((prev) => ({ ...prev, mealType: key }));
    if (errors.mealType) setErrors((prev) => ({ ...prev, mealType: undefined }));
  };

  const handleSearch = async () => {
    if (!form.foodName.trim()) return;
    setIsSearching(true);
    setErrors((prev) => ({ ...prev, foodName: undefined }));
    try {
      const res = await api.searchFood(form.foodName, form.quantity || 100);
      setSearchResults(res.data || []);
      if (res.data?.length === 0) {
        setErrors((prev) => ({ ...prev, foodName: "No nutrition data found." }));
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, foodName: "Search failed." }));
    } finally {
      setIsSearching(false);
    }
  };

  const selectFood = (food) => {
    setForm((prev) => ({
      ...prev,
      foodName: food.name,
      quantity: food.grams,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      unit: "g"
    }));
    setSearchResults([]);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const payload = { ...form, quantity: +form.quantity };
    let res;
    if (editItem) {
      res = await editEntry(editItem._id, payload);
    } else {
      res = await addEntry(payload);
    }

    if (res?.success) {
      setSuccess(true);
      setForm({ ...EMPTY, date: form.date, mealType: form.mealType });
      setErrors({});
      setTimeout(() => setSuccess(false), 2200);
    }
  };

  /* Quick stats */
  const todayKey   = getTodayDate();
  const todayCount = entries.filter((e) => e.date?.slice(0, 10) === todayKey).length;
  const totalCount = entries.length;
  const uniqueDays = new Set(entries.map((e) => e.date?.slice(0, 10))).size;

  return (
    <div className="diary-form-panel">

      {/* ── Header ── */}
      <div className="panel-header">
        <p className="panel-header__title">
          {editItem ? "✏️ Edit Entry" : "➕ Add Meal"}
        </p>
        <p className="panel-header__sub">
          {editItem ? "Update the details below" : "Log what you ate with quantity"}
        </p>
      </div>

      {/* ── Edit banner ── */}
      {editItem && (
        <div className="edit-banner">
          <span>⚠️</span>
          <span>Editing: <strong>{editItem.foodName}</strong></span>
          <button
            onClick={clearEdit}
            style={{ marginLeft: "auto", fontSize: 17, opacity: 0.7, cursor: "pointer" }}
          >×</button>
        </div>
      )}

      {/* ── Success flash ── */}
      {success && (
        <div className="success-flash">✅ Entry saved successfully!</div>
      )}

      {/* ── Form ── */}
      <form className="diary-form" onSubmit={handleSubmit} noValidate>

        {/* Meal type selector */}
        <div className="form-group">
          <span className="meal-type-label">Meal Type</span>
          <div className="meal-type-grid">
            {MEAL_TYPES.map(({ key, label, icon }) => (
              <button
                key={key}
                type="button"
                className={`meal-type-btn${form.mealType === key ? ` active-${key}` : ""}`}
                onClick={() => handleMealType(key)}
              >
                <span className="meal-icon">{icon}</span>
                {label}
              </button>
            ))}
          </div>
          {errors.mealType && <span className="form-error">{errors.mealType}</span>}
        </div>

        {/* Quantity + Unit */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Quantity</label>
            <input
              id="quantity-input"
              className="form-input"
              type="number"
              placeholder="e.g. 100"
              min="0"
              step="any"
              value={form.quantity}
              onChange={handleChange("quantity")}
            />
            {errors.quantity && <span className="form-error">{errors.quantity}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Unit</label>
            <select
              id="unit-select"
              className="form-select"
              value={form.unit}
              onChange={handleChange("unit")}
            >
              {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        {/* Food name */}
        <div className="form-group">
          <label className="form-label">Food Name (Search USDA)</label>
          <div style={{ display: "flex", gap: "10px" }}>
             <input
                id="food-name-input"
                className="form-input"
                type="text"
                placeholder="e.g. Chicken Rice, Dal, Apple…"
                value={form.foodName}
                onChange={handleChange("foodName")}
                autoComplete="off"
                style={{ flex: 1 }}
              />
             <button type="button" className="btn btn-submit" onClick={handleSearch} disabled={isSearching} style={{ width: "80px", flex: "none", padding: "10px" }}>
               {isSearching ? "..." : "Search"}
             </button>
          </div>
          {errors.foodName && <span className="form-error">{errors.foodName}</span>}
          
          {/* Search Dropdown / Results */}
          {searchResults.length > 0 && (
             <div className="search-results-dropdown" style={{ background: "#2a2a2a", borderRadius: "8px", marginTop: "8px", padding: "10px", maxHeight: "150px", overflowY: "auto" }}>
               <div style={{fontSize: "12px", color: "#aaa", marginBottom: "5px"}}>Select an item to autofill nutrition:</div>
               {searchResults.map((food, idx) => (
                  <div key={idx} onClick={() => selectFood(food)} style={{ padding: "8px", cursor: "pointer", borderBottom: "1px solid #333" }}>
                     <div style={{ color: "#fff", fontWeight: "bold" }}>{food.name}</div>
                     <div style={{ color: "#bbb", fontSize: "12px" }}>
                       {food.calories} kcal | P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g ({food.grams}g)
                     </div>
                  </div>
               ))}
             </div>
          )}
        </div>

        {/* Macronutrients Display (Read-Only) */}
        {(form.calories > 0 || form.protein > 0) && (
           <div className="nutrition-summary" style={{ background: "#1e1e1e", padding: "10px", borderRadius: "8px", display: "flex", justifyContent: "space-around", marginBottom: "15px" }}>
              <div style={{textAlign: "center"}}><div style={{fontSize: "12px", color: "#888"}}>Calories</div><div style={{fontWeight: "bold", color: "#fff"}}>{form.calories}</div></div>
              <div style={{textAlign: "center"}}><div style={{fontSize: "12px", color: "#888"}}>Protein</div><div style={{fontWeight: "bold", color: "#4caf50"}}>{form.protein}</div></div>
              <div style={{textAlign: "center"}}><div style={{fontSize: "12px", color: "#888"}}>Carbs</div><div style={{fontWeight: "bold", color: "#2196f3"}}>{form.carbs}</div></div>
              <div style={{textAlign: "center"}}><div style={{fontSize: "12px", color: "#888"}}>Fat</div><div style={{fontWeight: "bold", color: "#ff9800"}}>{form.fat}</div></div>
           </div>
        )}

        {/* Date */}
        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            id="date-input"
            className="form-input"
            type="date"
            value={form.date}
            onChange={handleChange("date")}
            max={getTodayDate()}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>

        {/* Food preview */}
        {form.foodName && (
          <div className="food-preview">
            <span className="food-preview__emoji">{getFoodEmoji(form.foodName)}</span>
            <span className="food-preview__text">
              <strong>{form.foodName}</strong>
              {form.quantity ? ` — ${form.quantity} ${form.unit}` : ""}
              {form.mealType
                ? ` · ${MEAL_TYPES.find((m) => m.key === form.mealType)?.label}`
                : ""}
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="form-actions">
          <button id="submit-btn" className="btn btn-submit" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : null}
            {loading ? "Saving…" : editItem ? "Update Entry" : "Add to Diary"}
          </button>
          {editItem && (
            <button className="btn btn-cancel" type="button" onClick={clearEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* ── Stats strip ── */}
      <div className="form-stats">
        <div className="stat-chip">
          <p className="stat-chip__value">{todayCount}</p>
          <p className="stat-chip__label">Today</p>
        </div>
        <div className="stat-chip">
          <p className="stat-chip__value">{totalCount}</p>
          <p className="stat-chip__label">Total</p>
        </div>
        <div className="stat-chip">
          <p className="stat-chip__value">{uniqueDays}</p>
          <p className="stat-chip__label">Days</p>
        </div>
      </div>
    </div>
  );
}
