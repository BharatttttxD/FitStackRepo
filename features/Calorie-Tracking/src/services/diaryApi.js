import axios from "axios";

// Rely on Vite proxy /api -> http://localhost:5001/api
const API        = axios.create({ baseURL: "/api/calorie/diary" });
const DIARY_API  = axios.create({ baseURL: "/api/diary" });

// All CRUD operations use the new MongoDB-backed endpoint
export const getAllEntries    = ()          => DIARY_API.get("/");
export const getEntriesByDate = (date)     => DIARY_API.get(`/?date=${date}`);
export const updateEntry      = (id, data) => DIARY_API.put(`/${id}`, data);
export const deleteEntry      = (id)       => DIARY_API.delete(`/${id}`);
export const createEntry      = (data)     => DIARY_API.post("/add", data);

// Food search
export const searchFood = (query, grams = 100) =>
  axios.get(`/api/calorie/food?q=${query}&grams=${grams}`);

