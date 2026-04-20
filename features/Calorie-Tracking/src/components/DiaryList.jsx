import { useState, useMemo } from "react";
import { useDiary } from "../context/DiaryContext";
import useGroupedEntries from "../hooks/useGroupedEntries";
import EntryCard from "./EntryCard";
import DeleteConfirm from "./DeleteConfirm";
import "../styles/DiaryList.css";

/* ── Meal column definitions ──────────────────────── */
const MEAL_COLS = [
  { key: "breakfast", label: "Breakfast", icon: "🌅" },
  { key: "lunch",     label: "Lunch",     icon: "☀️"  },
  { key: "snacks",    label: "Snacks",    icon: "🍪"  },
  { key: "dinner",    label: "Dinner",    icon: "🌙"  },
];

/* ────────────────────────────────────────────────── */
export default function DiaryList() {
  const { entries, loading, error, removeEntry, setEdit, clearError } = useDiary();

  const [search,       setSearch]       = useState("");
  const [dateFilter,   setDateFilter]   = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting,     setDeleting]     = useState(false);

  /* ── Filter entries ───────────────────────────── */
  const filtered = useMemo(() => {
    const todayKey     = new Date().toISOString().slice(0, 10);
    const yesterdayKey = (() => {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return d.toISOString().slice(0, 10);
    })();

    return entries.filter((e) => {
      const matchSearch = e.foodName?.toLowerCase().includes(search.toLowerCase());
      const eDate = e.date?.slice(0, 10) ?? "";
      const matchDate =
        dateFilter === "all"       ? true :
        dateFilter === "today"     ? eDate === todayKey :
        dateFilter === "yesterday" ? eDate === yesterdayKey :
        eDate === dateFilter;
      return matchSearch && matchDate;
    });
  }, [entries, search, dateFilter]);

  /* ── Group by date ──────────────────────────────── */
  const grouped = useGroupedEntries(filtered);

  /* ── Unique dates for filter dropdown ──────────── */
  const uniqueDates = useMemo(() =>
    [...new Set(entries.map((e) => e.date?.slice(0, 10)).filter(Boolean))]
      .sort()
      .reverse(),
    [entries]
  );

  /* ── Handlers ───────────────────────────────────── */
  const handleEdit = (entry) => setEdit(entry);

  const handleDelete = async (id) => {
    setDeleting(true);
    await removeEntry(id);
    setDeleting(false);
    setDeleteTarget(null);
  };

  return (
    <>
      <div className="diary-list-panel">

        {/* ── Toolbar ── */}
        <div className="list-toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              id="search-input"
              className="search-input"
              type="text"
              placeholder="Search food…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            id="date-filter"
            className="filter-select"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="all">All dates</option>
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            {uniqueDates.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* ── Error banner ── */}
        {error && (
          <div className="list-error">
            <span>⚠️</span>
            <span>{error}</span>
            <button className="error-close" onClick={clearError}>×</button>
          </div>
        )}

        {/* ── Content ── */}
        <div className="entries-scroll">
          {loading && entries.length === 0 ? (
            <div className="list-loading">
              <div className="spinner" />
              Loading your diary…
            </div>

          ) : grouped.length === 0 ? (
            <div className="list-empty">
              <div className="list-empty__icon">
                {search ? "🔎" : "🍽️"}
              </div>
              <p className="list-empty__title">
                {search ? "No results found" : "Your diary is empty"}
              </p>
              <p className="list-empty__sub">
                {search
                  ? `No meals matching "${search}"`
                  : "Add your first meal using the form on the left!"}
              </p>
            </div>

          ) : (
            /* ── Day groups ── */
            grouped.map(({ date, label, entries: dayEntries }) => {
              const totalForDay = dayEntries.length;
              const totalCal = dayEntries.reduce((sum, e) => sum + (Number(e.calories)||0), 0).toFixed(1);
              const totalPro = dayEntries.reduce((sum, e) => sum + (Number(e.protein)||0), 0).toFixed(1);
              const totalCarbs = dayEntries.reduce((sum, e) => sum + (Number(e.carbs)||0), 0).toFixed(1);
              const totalFat = dayEntries.reduce((sum, e) => sum + (Number(e.fat)||0), 0).toFixed(1);

              return (
                <div key={date} className="date-group">
                  {/* Day header */}
                  <div className="date-group__header">
                    <span className="date-group__badge">{label}</span>
                    <span className="date-group__date">
                      {label !== date
                        ? new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
                            day: "numeric", month: "short", year: "numeric",
                          })
                        : ""}
                    </span>
                    <div className="date-group__line" />
                    <div style={{fontSize: "12px", color: "#aaa", marginRight: "10px"}}>
                      🔥 {totalCal} kcal | P: {totalPro}g C: {totalCarbs}g F: {totalFat}g
                    </div>
                    <span className="date-group__count">
                      {totalForDay} item{totalForDay !== 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* ── 4 Meal Columns ── */}
                  <div className="meal-columns">
                    {MEAL_COLS.map(({ key, label: colLabel, icon }) => {
                      const colEntries = dayEntries.filter(
                        (e) => (e.mealType ?? "dinner") === key
                      );
                      return (
                        <div key={key} className={`meal-col meal-col--${key}`}>
                          {/* Column header */}
                          <div className="meal-col__header">
                            <span className="meal-col__icon">{icon}</span>
                            <span className="meal-col__title">{colLabel}</span>
                            {colEntries.length > 0 && (
                              <span className="meal-col__count">{colEntries.length}</span>
                            )}
                          </div>

                          {/* Cards or empty */}
                          {colEntries.length === 0 ? (
                            <div className="meal-col__empty">
                              <div className="meal-col__empty-icon">{icon}</div>
                              <p className="meal-col__empty-text">No {colLabel.toLowerCase()} logged</p>
                            </div>
                          ) : (
                            <div className="meal-col__cards">
                              {colEntries.map((entry) => (
                                <EntryCard
                                  key={entry._id}
                                  entry={entry}
                                  onEdit={handleEdit}
                                  onDelete={setDeleteTarget}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Delete modal */}
      <DeleteConfirm
        entry={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </>
  );
}
