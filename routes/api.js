const express = require('express');
const router = express.Router();
const recipeController = require('../controller/recipeController');
const apiKeyMiddleware = require('../middleware/apiKeyMiddleware');

router.get('/user/all', recipeController.getAllUsers);
router.post('/user/registration', recipeController.registerUser);
router.post('/auth/register', recipeController.registerUser);


router.post('/user/login', recipeController.loginUser);
router.post('/auth/login', recipeController.loginUser);

// Endpoint Resep
router.get('/recipes', apiKeyMiddleware, recipeController.getAllRecipes);
router.get('/recipes/:id', apiKeyMiddleware, recipeController.getRecipeById);

module.exports = router;