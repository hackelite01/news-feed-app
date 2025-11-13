# Quick Start Guide - Updated

## What's New? 🎉

Your news feed app now has **6 FREE RSS news sources** that don't require any API keys:
- BBC News
- CNN
- Reuters
- Al Jazeera
- NPR
- The Guardian

## Prerequisites

1. **MongoDB** must be installed and running
   - Download from: https://www.mongodb.com/try/download/community
   - Start service: `net start MongoDB` (Windows)

2. **Node.js** installed (v14 or higher)

## Installation Steps

### 1. Install Dependencies

**Backend:**
```powershell
cd server
npm install
```

**Frontend:**
```powershell
cd frontend
npm install
```

### 2. Configure MongoDB

Make sure MongoDB is running:
```powershell
# Check if running
Get-Service -Name MongoDB

# Start if needed
net start MongoDB
```

### 3. Create Admin User

```powershell
cd server
node seedAdmin.js
```

You should see:
```
MongoDB connected successfully
Admin user created successfully!
Username: admin
Password: admin
```

### 4. Start the Server

```powershell
cd server
npm run dev
```

You should see:
```
MongoDB connected successfully
Server is now listening on http://localhost:4000
```

### 5. Start the Frontend

In a new terminal:
```powershell
cd frontend
npm start
```

Frontend will open at: `http://localhost:3001`

### 6. Login and Use

1. Clear your browser localStorage (F12 → Console):
   ```javascript
   localStorage.clear()
   ```

2. Login with:
   - **Username**: `admin`
   - **Password**: `admin`

3. Select a news source from the sidebar:
   - **BBC News (RSS)** - No API key needed! ✅
   - **CNN (RSS)** - No API key needed! ✅
   - **Reuters (RSS)** - No API key needed! ✅
   - **Al Jazeera (RSS)** - No API key needed! ✅
   - **NPR (RSS)** - No API key needed! ✅
   - **The Guardian (RSS)** - No API key needed! ✅
   - All sources - Fetches from all available sources

4. Select a category (technology, business, sports, etc.)

5. Click **Save Preferences**

6. Enjoy your news feed! 📰

## Features

### RSS Sources (No API Keys Needed!)
- ✅ BBC News - Comprehensive UK & international news
- ✅ CNN - Breaking news and US coverage
- ✅ Reuters - Business and international news
- ✅ Al Jazeera - Middle East and global news
- ✅ NPR - In-depth US news and analysis
- ✅ The Guardian - UK perspective on global news

### Categories Available
- General
- Technology
- Business
- Entertainment
- Health
- Science
- Sports

### Search & Filter
- Search by title, author, source, or date
- Paginated results (10 per page)
- Real-time filtering

## Troubleshooting

### Issue: 403 Forbidden Errors
**Solution**: Clear localStorage and login again
```javascript
localStorage.clear()
```

### Issue: MongoDB Connection Error
**Solution**: Start MongoDB service
```powershell
net start MongoDB
```

### Issue: No News Loading
**Solutions**:
1. Check internet connection
2. Try a different news source
3. Check browser console for errors (F12)
4. Check server terminal for error messages

### Issue: Old Token/Auth Issues
**Solution**: Clear localStorage
```javascript
localStorage.clear()
// Then refresh and login again
```

## API Keys (Optional)

If you want to use NewsAPI or Guardian API:

1. Get API keys:
   - NewsAPI: https://newsapi.org/register
   - Guardian API: https://open-platform.theguardian.com/access/

2. Update `server/config.json`:
```json
{
  "secretKey": "your-secret-key",
  "newsAPIKey": "your-newsapi-key",
  "guardianAPIKey": "your-guardian-key"
}
```

But remember - **you don't need API keys** to use the RSS sources! 🎉

## Commands Cheat Sheet

```powershell
# Start MongoDB
net start MongoDB

# Stop MongoDB
net stop MongoDB

# Create/Reset Admin User
cd server
node seedAdmin.js

# Start Server (Development)
cd server
npm run dev

# Start Frontend
cd frontend
npm start

# View MongoDB Data
mongosh
use news-feed-app
db.users.find()
db.preferences.find()
```

## Default Ports

- **Backend API**: http://localhost:4000
- **Frontend**: http://localhost:3001
- **MongoDB**: mongodb://localhost:27017

## Project Structure

```
news-feed-app/
├── server/
│   ├── connections/database.js     # MongoDB connection
│   ├── endpoints/
│   │   ├── auth.js                 # Login
│   │   ├── news.js                 # RSS + API news sources
│   │   └── users.js                # User preferences
│   ├── models/
│   │   ├── user.js                 # User schema
│   │   └── preferences.js          # Preferences schema
│   ├── seedAdmin.js                # Create admin user
│   └── index.js                    # Server entry
├── frontend/
│   └── src/
│       ├── pages/Home.jsx          # Main news feed
│       ├── api/                    # API calls
│       └── components/             # UI components
└── Documentation files (.md)
```

## What Changed from SQLite?

- ✅ Migrated from SQLite to MongoDB
- ✅ Added 6 free RSS news sources
- ✅ Improved error handling
- ✅ Auto-redirect on token expiration
- ✅ Better authentication flow
- ✅ Parallel RSS fetching for performance

## Next Steps

1. Try different news sources
2. Explore different categories
3. Use the search function
4. Create additional user accounts (use Sign Up page)
5. Customize your preferences

## Support

For issues or questions, check:
- `TROUBLESHOOTING.md` - Auth and general issues
- `MONGODB_MIGRATION.md` - Database migration details
- `RSS_SOURCES.md` - RSS sources documentation

Enjoy your news feed app! 🚀📰
