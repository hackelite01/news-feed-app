# RSS News Sources Documentation

## Overview

The news feed app now includes **6 FREE RSS-based news sources** that don't require any API keys! These sources provide real-time news updates across multiple categories.

## Available RSS Sources

### 1. **BBC News** 🇬🇧
- **Source ID**: `BBC`
- **Categories**: General, Technology, Business, Entertainment, Health, Science, Sports
- **Language**: English
- **Features**: Trusted international news, comprehensive coverage

### 2. **CNN** 🇺🇸
- **Source ID**: `CNN`
- **Categories**: General, Technology, Business, Entertainment, Health, Sports
- **Language**: English
- **Features**: Breaking news, US & international coverage

### 3. **Reuters** 🌐
- **Source ID**: `Reuters`
- **Categories**: General, Technology, Business
- **Language**: English
- **Features**: International news agency, business focus

### 4. **Al Jazeera** 🌍
- **Source ID**: `AlJazeera`
- **Categories**: General
- **Language**: English
- **Features**: Middle East focus, global news

### 5. **NPR (National Public Radio)** 📻
- **Source ID**: `NPR`
- **Categories**: General, Technology, Business, Health, Science, Sports
- **Language**: English
- **Features**: In-depth reporting, quality journalism

### 6. **The Guardian** 📰
- **Source ID**: `TheGuardian`
- **Categories**: General, Technology, Business, Entertainment, Science, Sports
- **Language**: English
- **Features**: UK perspective, global news

## Legacy API Sources (Require Keys)

### 7. **NewsAPI** (requires API key)
- **Source ID**: `NewsAPI`
- **Categories**: All standard categories
- **Features**: Aggregates from multiple sources

### 8. **Guardian API** (requires API key)
- **Source ID**: `GuardianAPI`
- **Categories**: All standard categories
- **Features**: The Guardian's official API

## Supported Categories

All RSS sources support these categories (when available):
- **general** - Top headlines and general news
- **technology** - Tech, gadgets, software
- **business** - Finance, markets, economy
- **entertainment** - Movies, music, arts
- **health** - Medical, wellness
- **science** - Research, environment
- **sports** - All sports coverage

## How It Works

### Backend (Server)

The RSS feeds are parsed using the `rss-parser` package. Each source has specific RSS feed URLs for different categories.

**File**: `server/endpoints/news.js`

```javascript
const RSS_FEEDS = {
  BBC: {
    general: "http://feeds.bbci.co.uk/news/rss.xml",
    technology: "http://feeds.bbci.co.uk/news/technology/rss.xml",
    // ... more categories
  },
  // ... more sources
};
```

### Unified Data Format

All sources (RSS and API) return news in the same format:

```javascript
{
  title: "Article Title",
  publishedAt: "2025-11-13T10:00:00Z",
  author: "Author Name",
  source: "Source Name",
  url: "https://article-url.com",
  urlToImage: "https://image-url.com/image.jpg",
  apiSource: "BBC" // Which source it came from
}
```

### Frontend Selection

Users can select their preferred source from the sidebar:

```jsx
<Radio value="BBC" onChange={handleRadioChange}>
  BBC News (RSS)
</Radio>
```

## Usage Examples

### Get BBC Technology News
```javascript
{
  "country": "en",
  "category": "technology",
  "apiSource": "BBC"
}
```

### Get All Sources - General News
```javascript
{
  "country": "en",
  "category": "general",
  "apiSource": "all"
}
```

### Get NPR Science News
```javascript
{
  "country": "en",
  "category": "science",
  "apiSource": "NPR"
}
```

## Advantages of RSS Sources

✅ **No API Keys Required** - Free and open access  
✅ **No Rate Limits** - Unlimited requests  
✅ **No Costs** - Completely free  
✅ **Reliable** - Direct from news organizations  
✅ **Real-time** - Updated frequently  
✅ **Multiple Sources** - 6 different perspectives  

## Performance

The app now fetches from multiple sources in parallel using `Promise.all()`:

```javascript
const promises = Object.keys(apiCallFunctions).map((key) =>
  apiCallFunctions[key](country, category)
);

const results = await Promise.all(promises);
```

This ensures fast loading even when fetching from multiple RSS feeds.

## Error Handling

Each RSS source has built-in error handling:
- If a feed fails, it returns an empty array
- Other sources continue to load
- Errors are logged to the console
- The app never crashes due to a single source failure

## Customization

### Adding New RSS Sources

To add a new RSS source:

1. Add the feed URLs to `RSS_FEEDS` object in `server/endpoints/news.js`:
```javascript
NewSource: {
  general: "https://newssite.com/rss",
  technology: "https://newssite.com/tech/rss",
}
```

2. Add to `apiCallFunctions`:
```javascript
NewSource: (country, category) => getRSSNews("NewSource", category),
```

3. Add to frontend in `Home.jsx`:
```jsx
<Radio value="NewSource" onChange={handleRadioChange}>
  New Source (RSS)
</Radio>
```

### Category Mapping

If an RSS source doesn't have a specific category feed, it falls back to the general feed:

```javascript
const feedUrl = feeds[category] || feeds.general;
```

## Testing

### Test Individual Source:
```bash
curl -X POST http://localhost:4000/filter-news \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"country":"en","category":"technology","apiSource":"BBC"}'
```

### Test All Sources:
```bash
curl -X POST http://localhost:4000/filter-news \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"country":"en","category":"general","apiSource":"all"}'
```

## Troubleshooting

### No Articles Returned
- Check internet connection
- Verify RSS feed URL is still active
- Check server logs for error messages

### Images Not Loading
- Some RSS feeds don't provide images
- This is normal and handled gracefully
- `urlToImage` will be `null` in these cases

### Slow Loading
- RSS parsing can take a few seconds
- Parallel fetching optimizes this
- Consider caching (future enhancement)

## Future Enhancements

Potential improvements:
- Add caching to reduce RSS fetch frequency
- Add more international sources
- Allow users to add custom RSS feeds
- Implement category-specific filtering
- Add language-specific RSS feeds

## Summary

With 6 free RSS sources, users can now access news from:
- 🇬🇧 BBC (UK)
- 🇺🇸 CNN (US)
- 🌐 Reuters (International)
- 🌍 Al Jazeera (Middle East)
- 📻 NPR (US)
- 📰 The Guardian (UK)

All without needing any API keys! 🎉
