import { createContext, useContext, useReducer, useCallback } from "react";
import * as api from "../services/diaryApi";

/* ── State shape ──────────────────────────────────── */
const init = {
  entries:  [],
  loading:  false,
  error:    null,
  editItem: null,
};

/* ── Reducer ──────────────────────────────────────── */
function reducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":  return { ...state, loading: action.payload, error: null };
    case "SET_ERROR":    return { ...state, loading: false, error: action.payload };
    case "SET_ENTRIES":  return { ...state, loading: false, entries: action.payload };
    case "ADD_ENTRY":    return { ...state, loading: false, entries: [...state.entries, action.payload] };
    case "UPDATE_ENTRY": return {
      ...state, loading: false, editItem: null,
      entries: state.entries.map((e) => e._id === action.payload._id ? action.payload : e),
    };
    case "DELETE_ENTRY": return {
      ...state, loading: false,
      entries: state.entries.filter((e) => e._id !== action.payload),
    };
    case "SET_EDIT":   return { ...state, editItem: action.payload };
    case "CLEAR_EDIT": return { ...state, editItem: null };
    default:           return state;
  }
}

/* ── Context ──────────────────────────────────────── */
const DiaryContext = createContext(null);

export function DiaryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init);

  /* Fetch all */
  const fetchAll = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await api.getAllEntries();
      const entries = res.data?.data ?? res.data;
      dispatch({ type: "SET_ENTRIES", payload: entries });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.response?.data?.message || "Failed to load entries." });
    }
  }, []);

  /* Create – payload includes mealType */
  const addEntry = useCallback(async (data) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await api.createEntry(data);
      // New endpoint returns { success: true, data: entry }
      const entry = res.data?.data ?? res.data;
      dispatch({ type: "ADD_ENTRY", payload: entry });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.response?.data?.error || "Failed to add entry." });
      return { success: false };
    }
  }, []);

  /* Update – payload includes mealType */
  const editEntry = useCallback(async (id, data) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await api.updateEntry(id, data);
      const updatedEntry = res.data?.data ?? res.data;
      dispatch({ type: "UPDATE_ENTRY", payload: updatedEntry });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.response?.data?.message || "Failed to update entry." });
      return { success: false };
    }
  }, []);

  /* Delete */
  const removeEntry = useCallback(async (id) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await api.deleteEntry(id);
      dispatch({ type: "DELETE_ENTRY", payload: id });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.response?.data?.message || "Failed to delete entry." });
    }
  }, []);

  const setEdit   = (item) => dispatch({ type: "SET_EDIT",   payload: item });
  const clearEdit = ()     => dispatch({ type: "CLEAR_EDIT" });
  const clearError = ()    => dispatch({ type: "SET_ERROR",  payload: null });

  return (
    <DiaryContext.Provider value={{ ...state, fetchAll, addEntry, editEntry, removeEntry, setEdit, clearEdit, clearError }}>
      {children}
    </DiaryContext.Provider>
  );
}

export const useDiary = () => useContext(DiaryContext);
