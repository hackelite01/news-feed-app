<h1 align="center">
    <a href="http://localhost:3000/" target="blank_">
        <img height="120" alt="TrustNews" src="/frontend/src/assets/logo-transparent.png" />
    </a>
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

- You have installed Node.js. If not, you can download it from [here](https://nodejs.org/)
- You have MongoDB installed and running locally on port 27017

## Installation

1. Clone the repository using the following command:\
```git clone https://github.com/hackelite01/news-feed-app.git```
2. Navigate to the `frontend` folder and install the necessary dependencies:\
```cd frontend```\
```npm install```
3. Run the `frontend`:\
```npm run start```
4. Open a new terminal or split the current one (`Ctrl+Shift+5` on VS Code) and navigate to the `server` folder and install the necessary dependencies:\
```cd ../server```\
```npm install```
5. Make sure MongoDB is running on your local machine

6. Create an admin user by running the seed script:\
```node seedAdmin.js```\
This will create a user with username: `admin` and password: `admin`

7. Run the `server` and the app is ready to operate:\
```npm run dev```

## Usage

- After installing and running the application, you can navigate to [http://localhost:3000/](http://localhost:3000/)
- Login with the admin account (username: `admin`, password: `admin`) or create a new account by clicking [Create Account](http://localhost:3000/signup)
- Customize your news feed preferences to get articles tailored to your interests
- You can save your applied filters with the Save Preferences button
- You can search any article by their title, author, source, and publication date
- Select from verified sources: BBC, CNN, Reuters, Al Jazeera, NPR, The Guardian, NewsAPI, and GuardianAPI
- Enjoy reading the latest news in your personalized news feed!


---

Thank you for using TrustNews! We hope you enjoy your personalized verified news experience.
