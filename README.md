<h1 align="center">
    
    <br>
    TrustNews • Personalized Verified News Feed
</h1>
Welcome to TrustNews! This application provides users with a personalized news experience from verified and trusted sources worldwide, with a modern and professional user interface.

## Features

- **Verified News Sources**: Access news from 6 premium sources including BBC, CNN, Reuters, Al Jazeera, NPR, and The Guardian
- **Personalized News Feed**: Receive news articles based on your chosen topics and preferences
- **Customizable Preferences**: Tailor your news feed by selecting specific categories, languages, and sources
- **Save Preferences**: Your desired preferences are saved and loaded automatically when you login
- **Modern UI**: Enjoy a clean, professional, and trust-inspiring interface with light colors
- **RSS Feed Integration**: Free news sources using RSS feeds - no API keys required for most sources


## Prerequisites

Before you begin, ensure that you have met the following requirements:

- **Node.js**: Download and install from [nodejs.org](https://nodejs.org/) (v14 or higher recommended)
- **MongoDB**: Download and install from [mongodb.com](https://www.mongodb.com/try/download/community)
  - MongoDB should be running on `localhost:27017` (default port)

## Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/hackelite01/news-feed-app.git
cd news-feed-app
```

### Step 2: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 3: Install Server Dependencies
```bash
cd ../server
npm install
```

### Step 4: Start MongoDB
Make sure MongoDB is running on your local machine:

**Windows:**
```powershell
# If MongoDB is installed as a service, it should start automatically
# Otherwise, run:
mongod
```

**Mac/Linux:**
```bash
# Start MongoDB service
brew services start mongodb-community  # Mac with Homebrew
# OR
sudo systemctl start mongod  # Linux
# OR
mongod  # Run directly
```

### Step 5: Create Admin User
From the `server` folder, run the seed script:
```bash
node seedAdmin.js
```
This creates an admin account with:
- **Username**: `admin`
- **Password**: `admin`

### Step 6: Start the Application

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm run dev
```
The server will run on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

## Usage

1. Open your browser and navigate to [http://localhost:3000/](http://localhost:3000/)
2. **Login** with the admin account:
   - Username: `admin`
   - Password: `admin`
   
   Or **Create a new account** by clicking the [Create Account](http://localhost:3000/signup) link

3. **Customize your news feed**:
   - Select your preferred language (English, French, Turkish)
   - Choose news categories (general, technology, business, etc.)
   - Pick trusted sources (BBC, CNN, Reuters, Al Jazeera, NPR, The Guardian, or All)

4. **Save your preferences** using the "Save Preferences" button - they'll be loaded automatically on your next login

5. **Search articles** by title, author, source, or publication date using the search bar

6. **Read trusted articles** by clicking on any news card

## Available News Sources

- **BBC** - Global news coverage
- **CNN** - Breaking news and analysis
- **Reuters** - International news agency
- **Al Jazeera** - Middle East and international news
- **NPR** - National Public Radio news
- **The Guardian** - UK and world news
- **NewsAPI** - Aggregated news (requires API key)
- **GuardianAPI** - The Guardian API (requires API key)

## Troubleshooting

### MongoDB Connection Issues
If you see "Error connecting to MongoDB":
```bash
# Check if MongoDB is running
mongosh  # or mongo

# If not running, start it:
mongod
```

### Port Already in Use
If port 3000 or 5000 is already in use:
```bash
# Find and kill the process using the port
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issues
If you encounter dependency errors:
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```


---

Thank you for using TrustNews! We hope you enjoy your personalized verified news experience.
