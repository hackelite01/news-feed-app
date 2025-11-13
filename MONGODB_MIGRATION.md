# MongoDB Migration Guide

## What Changed

The application has been successfully migrated from **SQLite** to **MongoDB**.

### Changes Made:

1. ✅ **Removed**: `sequelize` and `sqlite3` packages
2. ✅ **Added**: `mongoose` package for MongoDB
3. ✅ **Updated**: Database connection to use MongoDB (localhost:27017)
4. ✅ **Converted**: All models from Sequelize to Mongoose schemas
5. ✅ **Updated**: All endpoints to use Mongoose queries
6. ✅ **Created**: Admin user seed script

## Prerequisites

**You must have MongoDB installed and running on your local machine.**

### Installing MongoDB on Windows:

1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install MongoDB (use default settings)
3. MongoDB should start automatically as a Windows service
4. Default connection: `mongodb://localhost:27017`

### Verify MongoDB is Running:

```powershell
# Check if MongoDB service is running
Get-Service -Name MongoDB

# Or try connecting with mongo shell
mongosh
```

If MongoDB is not installed, install it before proceeding.

## Setup Instructions

### 1. Make sure MongoDB is running

```powershell
# Start MongoDB service if not running
net start MongoDB
```

### 2. Create Admin User

Run the seed script to create an admin user with credentials `admin/admin`:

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

### 3. Start the Server

```powershell
cd server
npm run dev
```

### 4. Login with Admin Credentials

- **Username**: `admin`
- **Password**: `admin`

## Database Information

- **Database Name**: `news-feed-app`
- **Connection String**: `mongodb://localhost:27017/news-feed-app`
- **Collections**:
  - `users` - User accounts
  - `preferences` - User preferences (linked to users)

## Viewing Your Data

You can view your MongoDB data using:

1. **MongoDB Compass** (GUI): https://www.mongodb.com/products/compass
   - Connect to: `mongodb://localhost:27017`
   - Navigate to database: `news-feed-app`

2. **mongosh** (CLI):
   ```bash
   mongosh
   use news-feed-app
   db.users.find()
   db.preferences.find()
   ```

## Troubleshooting

### Error: "MongoServerError: connect ECONNREFUSED"

**Solution**: MongoDB is not running. Start it:
```powershell
net start MongoDB
```

### Error: "MongoDB is not installed"

**Solution**: Install MongoDB Community Server from the official website.

### Want to reset the database?

```bash
mongosh
use news-feed-app
db.dropDatabase()
# Then run seedAdmin.js again
```

### Clear localStorage and re-login

Since we changed the database, old tokens won't work:
1. Open browser console (F12)
2. Run: `localStorage.clear()`
3. Refresh the page
4. Login with: `admin` / `admin`

## Migration Details

### Model Changes:

**Sequelize → Mongoose**

- `User.findOne({ where: { username } })` → `User.findOne({ username })`
- `user.id` → `user._id` (MongoDB uses `_id` for primary keys)
- `userPreferences.dataValues` → `userPreferences` (Mongoose returns plain objects)
- Removed transactions (MongoDB handles this differently)

### Schema Differences:

**User Model:**
- Added `timestamps: true` (automatic `createdAt` and `updatedAt`)
- `_id` is automatically created by MongoDB (ObjectId)

**Preferences Model:**
- `userId` is now a reference to User (`ObjectId`)
- One-to-one relationship maintained through unique constraint

## Next Steps

1. ✅ Make sure MongoDB is installed and running
2. ✅ Run `node seedAdmin.js` to create admin user
3. ✅ Start the server with `npm run dev`
4. ✅ Clear browser localStorage
5. ✅ Login with `admin` / `admin`
6. ✅ Enjoy your MongoDB-powered news feed app!
