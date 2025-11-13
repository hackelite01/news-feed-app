const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/user");
const Preferences = require("./models/preferences");

// MongoDB connection string
const MONGODB_URI = "mongodb://localhost:27017/news-feed-app";

async function seedAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully");

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ username: "admin" });
    
    if (existingAdmin) {
      console.log("Admin user already exists!");
      console.log(`Username: admin`);
      console.log(`User ID: ${existingAdmin._id}`);
      await mongoose.connection.close();
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash("admin", 10);

    // Create admin user
    const adminUser = await User.create({
      username: "admin",
      password: hashedPassword,
    });

    console.log("Admin user created successfully!");
    console.log(`Username: admin`);
    console.log(`Password: admin`);
    console.log(`User ID: ${adminUser._id}`);

    // Create default preferences for admin
    const adminPreferences = await Preferences.create({
      userId: adminUser._id,
      country: "en",
      category: "general",
      apiSource: "all",
    });

    console.log("Admin preferences created successfully!");
    console.log(`Preferences ID: ${adminPreferences._id}`);

    // Close the connection
    await mongoose.connection.close();
    console.log("\nDatabase connection closed. Admin user is ready to use!");
    console.log("\nLogin credentials:");
    console.log("  Username: admin");
    console.log("  Password: admin");
    
  } catch (error) {
    console.error("Error seeding admin user:", error);
    process.exit(1);
  }
}

// Run the seed function
seedAdmin();
