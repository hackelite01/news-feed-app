import axios from "axios";

export async function createAccount(user) {
  const response = axios.post("http://localhost:4000/user", {
    username: user.username,
    password: user.password,
  });
  return response;
}

export async function login(user) {
  const response = await axios.post("http://localhost:4000/auth", {
    username: user.username,
    password: user.password,
  });

  window.localStorage.setItem("token", response.data.token);
  return response;
}

export async function getPreferences() {
  try {
    const token = window.localStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found");
    }
    
    const response = await axios.get("http://localhost:4000/user/preferences", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Token is invalid or expired, redirect to login
      window.localStorage.removeItem("token");
      window.location.href = "/login";
    }
    throw error;
  }
}

export async function updatePreferences(userPreferences) {
  try {
    const token = window.localStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found");
    }
    
    const response = await axios.put(
      "http://localhost:4000/user/preferences",
      {
        country: userPreferences.country,
        category: userPreferences.category,
        apiSource: userPreferences.apiSource,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error) {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Token is invalid or expired, redirect to login
      window.localStorage.removeItem("token");
      window.location.href = "/login";
    }
    throw error;
  }
}
