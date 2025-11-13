# Troubleshooting Guide

## 403 Forbidden Errors

If you're experiencing 403 (Forbidden) errors on API endpoints, this is typically an authentication issue. Here's how to resolve it:

### Quick Fix

1. **Clear your browser's localStorage and re-login:**
   - Open your browser's Developer Console (F12)
   - Go to the Console tab
   - Run: `localStorage.clear()`
   - Refresh the page (F5)
   - Login again with your credentials

### Common Causes

1. **Expired Token**: JWT tokens expire after 3 days. The app will now automatically redirect you to login when this happens.

2. **Invalid Token**: The token might be corrupted or signed with a different secret key.

3. **Missing Token**: You might not be logged in.

### Debugging

To check your token status, open the browser console and run:

```javascript
// Check if token exists
console.log('Token exists:', !!localStorage.getItem('token'));

// View token
console.log('Token:', localStorage.getItem('token'));

// Decode token (see expiration time)
const token = localStorage.getItem('token');
if (token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => 
    '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
  ).join(''));
  const decoded = JSON.parse(jsonPayload);
  console.log('Token payload:', decoded);
  console.log('Expires at:', new Date(decoded.exp * 1000));
  console.log('Is expired:', decoded.exp < Date.now() / 1000);
}
```

### Recent Improvements

The following improvements have been made to handle authentication errors better:

1. **Auto-redirect on auth failure**: When you receive a 401 or 403 error, you'll automatically be redirected to the login page.

2. **Token validation**: The app now checks if your token is expired before making API calls.

3. **Better error messages**: Server logs now show more detailed authentication error messages.

### Server-Side Logs

Check your server terminal for authentication-related log messages:
- "No token provided" - The request didn't include an Authorization header
- "Token verification failed" - The token is invalid or expired

### Manual Token Removal

If you need to manually remove your token:

```javascript
localStorage.removeItem('token');
```

Then refresh the page and login again.
