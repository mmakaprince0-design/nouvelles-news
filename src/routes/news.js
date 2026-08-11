const express = require('express');
const axios = require('axios');

const router = express.Router();

const API_KEY = process.env.NEWS_API_KEY;

const NEWS_API_BASE_URL = 'https://newsapi.org/v2';


// Simple in-memory cache to avoid hitting NewsAPI's rate limits
// (Developer plan is limited to 100 requests/day)
const cache = new Map();
const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes

function getCacheKey(req) {
  return req.originalUrl;
}

function getFromCache(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_DURATION_MS) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

/**
 * GET /api/news/top-headlines
 * Query params: country, category, q, pageSize, page
 * Example: /api/news/top-headlines?country=us&category=technology
 */
router.get('/top-headlines', async (req, res) => {
  try {
    const { country = 'us', category, q, pageSize = 20, page = 1 } = req.query;

    const cacheKey = getCacheKey(req);
    const cached = getFromCache(cacheKey);
    if (cached) return res.json(cached);

    const params = { country, pageSize, page, apiKey: API_KEY };
    if (category) params.category = category;
    if (q) params.q = q;

    const response = await axios.get(`${NEWS_API_BASE_URL}/top-headlines`, { params });

    setCache(cacheKey, response.data);
    res.json(response.data);
  } catch (error) {
    handleNewsApiError(error, res);
  }
});

/**
 * GET /api/news/search
 * Query params: q (required), sortBy, language, from, to, pageSize, page
 * Example: /api/news/search?q=elections&sortBy=publishedAt
 */
router.get('/search', async (req, res) => {
  try {
    const { q, sortBy = 'publishedAt', language = 'en', from, to, pageSize = 20, page = 1 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }

    const cacheKey = getCacheKey(req);
    const cached = getFromCache(cacheKey);
    if (cached) return res.json(cached);

    const params = { q, sortBy, language, pageSize, page, apiKey: API_KEY };
    if (from) params.from = from;
    if (to) params.to = to;

    const response = await axios.get(`${NEWS_API_BASE_URL}/everything`, { params });

    setCache(cacheKey, response.data);
    res.json(response.data);
  } catch (error) {
    handleNewsApiError(error, res);
  }
});

/**
 * GET /api/news/sources
 * Query params: category, language, country
 */
router.get('/sources', async (req, res) => {
  try {
    const { category, language, country } = req.query;

    const cacheKey = getCacheKey(req);
    const cached = getFromCache(cacheKey);
    if (cached) return res.json(cached);

    const params = { apiKey: API_KEY };
    if (category) params.category = category;
    if (language) params.language = language;
    if (country) params.country = country;

    const response = await axios.get(`${NEWS_API_BASE_URL}/top-headlines/sources`, { params });

    setCache(cacheKey, response.data);
    res.json(response.data);
  } catch (error) {
    handleNewsApiError(error, res);
  }
});

function handleNewsApiError(error, res) {
  console.error('NewsAPI error:', error.response?.data || error.message);

  if (error.response) {
    // NewsAPI returned an error response (bad key, rate limit, bad params, etc.)
    return res.status(error.response.status).json({
      error: error.response.data?.message || 'Error fetching data from NewsAPI',
    });
  }

  res.status(500).json({ error: 'Failed to reach NewsAPI' });
}

module.exports = router;