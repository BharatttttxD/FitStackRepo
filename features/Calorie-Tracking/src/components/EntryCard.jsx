import "../styles/DiaryList.css";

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

function formatTime(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (isNaN(d)) return "";
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

export default function EntryCard({ entry, onEdit, onDelete }) {
  const mealClass = `entry-card entry-card--${entry.mealType ?? "dinner"}`;

  return (
    <div className={mealClass}>
      <div className="entry-card__top">
        <div className="entry-card__emoji">{getFoodEmoji(entry.foodName)}</div>
        <div className="entry-card__actions">
          <button
            className="action-btn action-btn--edit"
            onClick={() => onEdit(entry)}
            title="Edit"
          >✏️</button>
          <button
            className="action-btn action-btn--delete"
            onClick={() => onDelete(entry)}
            title="Delete"
          >🗑️</button>
        </div>
      </div>

      <p className="entry-card__name">{entry.foodName}</p>

      <span className="entry-card__qty">
        ⚖️ {entry.quantity} {entry.unit}
      </span>
      {(entry.calories > 0 || entry.protein > 0) && (
        <span className="entry-card__qty" style={{ display: "block", marginTop: "4px", fontSize: "11px", color: "#ccc" }}>
          🔥 {entry.calories} kcal (P: {entry.protein}g, C: {entry.carbs}g, F: {entry.fat}g)
        </span>
      )}

      {entry.createdAt && (
        <p className="entry-card__time">🕐 {formatTime(entry.createdAt)}</p>
      )}
    </div>
  );
}
