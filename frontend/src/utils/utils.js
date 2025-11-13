export const logOut = () => {
  window.localStorage.removeItem("token");
  window.location.reload();
};

// Helper function to check if token exists
export const isAuthenticated = () => {
  const token = window.localStorage.getItem("token");
  return token !== null && token !== undefined && token !== "";
};

// Helper function to decode JWT token (without verification)
export const decodeToken = () => {
  const token = window.localStorage.getItem("token");
  if (!token) return null;
  
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};

// Helper function to check if token is expired
export const isTokenExpired = () => {
  const decoded = decodeToken();
  if (!decoded || !decoded.exp) return true;
  
  const currentTime = Date.now() / 1000;
  return decoded.exp < currentTime;
};

export const calculateTotalPages = (filteredNews, itemsPerPage) => {
  return Math.ceil(filteredNews.length / itemsPerPage);
};

export const filterNewsByCriteria = (data, query) => {
  return data.filter((article) => {
    const { title, publishedAt, source, author } = article;
    return (
      (title && title.toLowerCase().includes(query.toLowerCase())) ||
      (author && author.toLowerCase().includes(query.toLowerCase())) ||
      (publishedAt && publishedAt.includes(query)) ||
      (source && source && source.toLowerCase().includes(query.toLowerCase()))
    );
  });
};
