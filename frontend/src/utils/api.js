const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const fetchAPI = async (url, options = {}) => {
  try {
    const token = localStorage.getItem("token");
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let errorMessage = "Something went wrong";
      let errorCode = response.status;

      try {
        const error = await response.json();
        errorMessage = error.error || errorMessage;
      } catch (e) {
        errorMessage = `HTTP ${response.status}`;
      }

      const error = new Error(errorMessage);
      error.status = errorCode;
      throw error;
    }

    return await response.json();
  } catch (error) {
    if (error.status) {
      throw error;
    }
    throw new Error(error.message || "Network error");
  }
};

export const login = (email, password) =>
  fetchAPI("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const register = (name, email, password) =>
  fetchAPI("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

export const getMe = () => fetchAPI("/api/auth/me");

export const searchScholarships = (query, page = 1, limit = 6) =>
  fetchAPI(
    `/api/scholarships/search?q=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );
