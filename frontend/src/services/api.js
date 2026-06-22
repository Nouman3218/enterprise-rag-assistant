import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

API.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

// ==========================
// Authentication
// ==========================

export async function registerUser(full_name, email, password) {
  const { data } = await API.post("/auth/register", {
    full_name,
    email,
    password,
  });

  return data;
}

export async function loginUser(email, password) {
  const { data } = await API.post("/auth/login", {
    email,
    password,
  });

  return data;
}

// ==========================
// Dashboard
// ==========================

export async function getStats() {
  const { data } = await API.get("/stats");
  return data;
}

// ==========================
// Chat
// ==========================

export async function askQuestion(query) {
  const { data } = await API.post("/chat", {
    query,
  });

  return data;
}

// ==========================
// Upload
// ==========================

export async function uploadDocument(file) {
  const formData = new FormData();

  formData.append("file", file);

  const { data } = await API.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
}

// ==========================
// Documents
// ==========================

export async function getDocuments() {
  const { data } = await API.get("/documents");
  return data;
}

export async function deleteDocument(filename) {
  const { data } = await API.delete(
    `/documents/${encodeURIComponent(filename)}`
  );

  return data;
}

// ==========================
// Chat History
// ==========================

export async function getHistory() {
  const { data } = await API.get("/history");
  return data;
}

export default API;