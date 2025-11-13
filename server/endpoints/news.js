const axios = require("axios");
const Parser = require("rss-parser");
const { Constants } = require("../constants");

// Configure parser to extract media fields
const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'media:content'],
      ['media:thumbnail', 'media:thumbnail'],
      ['content:encoded', 'content:encoded'],
    ]
  }
});

// RSS Feed URLs for different sources and categories
const RSS_FEEDS = {
  BBC: {
    general: "http://feeds.bbci.co.uk/news/rss.xml",
    technology: "http://feeds.bbci.co.uk/news/technology/rss.xml",
    business: "http://feeds.bbci.co.uk/news/business/rss.xml",
    entertainment: "http://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
    health: "http://feeds.bbci.co.uk/news/health/rss.xml",
    science: "http://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
    sports: "http://feeds.bbci.co.uk/sport/rss.xml",
  },
  CNN: {
    general: "http://rss.cnn.com/rss/cnn_topstories.rss",
    technology: "http://rss.cnn.com/rss/cnn_tech.rss",
    business: "http://rss.cnn.com/rss/money_latest.rss",
    entertainment: "http://rss.cnn.com/rss/cnn_showbiz.rss",
    health: "http://rss.cnn.com/rss/cnn_health.rss",
    sports: "http://rss.cnn.com/rss/si_topstories.rss",
  },
  Reuters: {
    general: "https://news.google.com/rss/search?q=site:reuters.com&hl=en-US&gl=US&ceid=US:en",
    technology: "https://news.google.com/rss/search?q=site:reuters.com+technology&hl=en-US&gl=US&ceid=US:en",
    business: "https://news.google.com/rss/search?q=site:reuters.com+business&hl=en-US&gl=US&ceid=US:en",
    science: "https://news.google.com/rss/search?q=site:reuters.com+science&hl=en-US&gl=US&ceid=US:en",
    health: "https://news.google.com/rss/search?q=site:reuters.com+health&hl=en-US&gl=US&ceid=US:en",
    sports: "https://news.google.com/rss/search?q=site:reuters.com+sports&hl=en-US&gl=US&ceid=US:en",
    entertainment: "https://news.google.com/rss/search?q=site:reuters.com+entertainment&hl=en-US&gl=US&ceid=US:en",
  },
  AlJazeera: {
    general: "https://www.aljazeera.com/xml/rss/all.xml",
  },
  NPR: {
    general: "https://feeds.npr.org/1001/rss.xml",
    technology: "https://feeds.npr.org/1019/rss.xml",
    business: "https://feeds.npr.org/1006/rss.xml",
    health: "https://feeds.npr.org/1128/rss.xml",
    science: "https://feeds.npr.org/1007/rss.xml",
    sports: "https://feeds.npr.org/1055/rss.xml",
  },
  TheGuardian: {
    general: "https://www.theguardian.com/world/rss",
    technology: "https://www.theguardian.com/uk/technology/rss",
    business: "https://www.theguardian.com/uk/business/rss",
    entertainment: "https://www.theguardian.com/uk/culture/rss",
    science: "https://www.theguardian.com/science/rss",
    sports: "https://www.theguardian.com/uk/sport/rss",
  },
};

// Function to parse RSS feed and return unified format
const parseRSSFeed = async function (feedUrl, sourceName) {
  try {
    console.log(`Fetching RSS feed from ${sourceName}: ${feedUrl}`);
    const feed = await parser.parseURL(feedUrl);
    console.log(`Successfully fetched ${feed.items.length} items from ${sourceName}`);
    
    return feed.items.slice(0, 40).map((item) => {
      // Try to extract image from multiple possible locations in RSS feed
      let imageUrl = null;
      
      // Check enclosure (common in podcasts and media feeds)
      if (item.enclosure && item.enclosure.url) {
        imageUrl = item.enclosure.url;
      }
      // Check media:content or media:thumbnail (common in news feeds)
      else if (item['media:content'] && item['media:content']['$'] && item['media:content']['$'].url) {
        imageUrl = item['media:content']['$'].url;
      }
      else if (item['media:thumbnail'] && item['media:thumbnail']['$'] && item['media:thumbnail']['$'].url) {
        imageUrl = item['media:thumbnail']['$'].url;
      }
      // Check content:encoded for img tags
      else if (item['content:encoded'] || item.content) {
        const content = item['content:encoded'] || item.content;
        const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch && imgMatch[1]) {
          imageUrl = imgMatch[1];
        }
      }
      // Check description for img tags
      else if (item.description) {
        const imgMatch = item.description.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch && imgMatch[1]) {
          imageUrl = imgMatch[1];
        }
      }
      // Check contentSnippet for image URLs
      else if (item.contentSnippet) {
        const urlMatch = item.contentSnippet.match(/(https?:\/\/[^\s]+\.(?:jpg|jpeg|png|gif|webp))/i);
        if (urlMatch && urlMatch[1]) {
          imageUrl = urlMatch[1];
        }
      }
      
      return {
        title: item.title || "No title",
        publishedAt: item.pubDate || item.isoDate || new Date().toISOString(),
        author: item.creator || item.author || "Unknown",
        source: sourceName,
        url: item.link || item.guid,
        urlToImage: imageUrl,
        apiSource: sourceName,
      };
    });
  } catch (error) {
    console.error(`Error fetching RSS from ${sourceName}:`, error.message);
    console.error(`Feed URL: ${feedUrl}`);
    return [];
  }
};

// Function to get news from RSS sources
const getRSSNews = async function (sourceName, category) {
  const feeds = RSS_FEEDS[sourceName];
  if (!feeds) {
    console.log(`RSS source ${sourceName} not found`);
    return [];
  }

  // Get the feed URL for the category, fallback to general
  const feedUrl = feeds[category] || feeds.general;
  if (!feedUrl) {
    console.log(`No feed found for ${sourceName} - ${category}`);
    return [];
  }

  return await parseRSSFeed(feedUrl, sourceName);
};

// Function to call NewsAPI endpoint and get desired results with desired format.
const newsAPINews = async function (country, category) {
  const newsAPIEndpoint = "https://newsapi.org/v2/top-headlines";
  /* 
  We make this check here because NewsAPI accepts ISO country codes
  whereas the GuardianAPI accepts ISO language codes.
  */
  country = country === "en" ? "us" : country;
  // Desired params from user to get the news.
  const params = {
    category,
    country,
    pageSize: 40,
    apiKey: Constants.newsAPIKey,
  };

  try {
    const response = await axios.get(newsAPIEndpoint, { params });
    const articles = response.data.articles;

    /* 
    This is the unified object structure that I've created.
    I want to return only these data with these keys. Later we'll be
    using the same structure with GuardianAPI.
    */
    return articles.map((article) => ({
      title: article.title,
      publishedAt: article.publishedAt,
      author: article.author,
      source: article.source.name,
      url: article.url,
      urlToImage: article.urlToImage,
      apiSource: "NewsAPI", // Manually added api source to filter
    }));
  } catch (error) {
    console.log("Error fetching from NewsAPI:", error.message);
    return [];
  }
};

const guardianAPINews = async function (country, category) {
  const guardianEndpoint = `https://content.guardianapis.com/search`;
  // Desired params from user to get the news.
  const params = {
    q: category,
    lang: country,
    "page-size": 40,
    "api-key": Constants.guardianAPIKey,
  };

  try {
    const response = await axios.get(guardianEndpoint, { params });
    /* 
    Apply the same unified object structure for GuardianAPI as well.
    We have some keys that this API does not provide for us so we'll 
    be using generic values for them.
    */
    return response.data.response.results.map((article) => ({
      title: article.webTitle,
      publishedAt: article.webPublicationDate,
      author: "anonymous", // API does not provides "author"
      source: "general", // API does not provides "source"
      url: article.webUrl,
      urlToImage: null, // API does not provides an image
      apiSource: "GuardianAPI", // Manually added api source to filter
    }));
  } catch (error) {
    console.log("Error fetching from GuardianAPI:", error.message);
    return [];
  }
};

/*
So this part is a little bit complicated, with these helper functions
we make the apiSource filtering. For example if the user wants to see the 
news from only GuardianAPI we'll only make call to GuardianAPI.
*/

// An object for the apiSource: "NewsAPI", "GuardianAPI", or RSS sources
const apiCallFunctions = {
  NewsAPI: (country, category) => newsAPINews(country, category),
  GuardianAPI: (country, category) => guardianAPINews(country, category),
  BBC: (country, category) => getRSSNews("BBC", category),
  CNN: (country, category) => getRSSNews("CNN", category),
  Reuters: (country, category) => getRSSNews("Reuters", category),
  AlJazeera: (country, category) => getRSSNews("AlJazeera", category),
  NPR: (country, category) => getRSSNews("NPR", category),
  TheGuardian: (country, category) => getRSSNews("TheGuardian", category),
};

// Function for concating the desired results to one unified response array.
const getFunctionResponses = async (country, category) => {
  let responseArray = [];
  /* 
  If only "NewsAPI" requested, this for loop will run once and return 
  only NewsAPI news. If "all" is requested will run twice and get both 
  results then it will concat them to each other.
  */
  const promises = Object.keys(apiCallFunctions).map((key) =>
    apiCallFunctions[key](country, category)
  );
  
  const results = await Promise.all(promises);
  results.forEach((result) => {
    if (result && result.length > 0) {
      responseArray = [...responseArray, ...result];
    }
  });
  
  return responseArray;
};

// Final part of the process. If "all" requested run getFunctionResponses.
// If not only run requested source
const handleFilters = async (apiSource, country, category) => {
  if (apiCallFunctions[apiSource]) {
    return await apiCallFunctions[apiSource](country, category);
  } else {
    return await getFunctionResponses(country, category);
  }
};

module.exports = {
  // Endpoint for returning the desired/filtered news data.
  filteredNews: async function (req, res) {
    const { country, category, apiSource } = req.body;

    try {
      const response = await handleFilters(apiSource, country, category);
      return res.json(response);
    } catch (error) {
      console.error("Error fetching and filtering API responses:", error);
      res.status(500).json({ OK: false, message: "Internal server error" });
    }
  },
};
