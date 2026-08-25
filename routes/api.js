const express = require('express');
const router = express.Router();

// Import Controller
const {
  registerUser,
  loginUser,
  getProfile,
  generateApiKey,
  getAllRecipes
} = require('../controller/recipeController');

// Import Middleware
const verifyJWT = require('../middleware/verifyJWT');
const apiKeyMiddleware = require('../middleware/apiKeyMiddleware');

// Auth Routes (Public)
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);

// User Routes (Protected via JWT)
router.get('/user/profile', verifyJWT, getProfile);
router.post('/user/generate-key', verifyJWT, generateApiKey); // Rute yang dicari Postman

// Recipe Routes (Protected via API Key)
router.get('/v1/recipes', apiKeyMiddleware, getAllRecipes);

module.exports = router;