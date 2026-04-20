import "../styles/DiaryList.css";

export default function DeleteConfirm({ entry, onConfirm, onCancel, loading }) {
  if (!entry) return null;

  return (
    <div className="confirm-overlay" onClick={onCancel}>
      <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-box__icon">🗑️</div>
        <h3 className="confirm-box__title">Delete Entry?</h3>
        <p className="confirm-box__desc">
          Remove <strong style={{ color: "#fff" }}>{entry.foodName}</strong> from your diary?
          This cannot be undone.
        </p>
        <div className="confirm-box__btns">
          <button className="btn-ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button
            className="btn-danger"
            onClick={() => onConfirm(entry._id)}
            disabled={loading}
          >
            {loading ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
