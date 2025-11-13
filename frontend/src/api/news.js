import axios from "axios";

export async function getFilteredNews(userPreferences) {
  try {
    const token = window.localStorage.getItem("token");
    if (!token) {
      throw new Error("No authentication token found");
    }
    
    const response = await axios.post(
      "http://localhost:4000/filter-news",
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
