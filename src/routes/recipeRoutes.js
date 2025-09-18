const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

router.post('/', recipeController.addRecipe.bind(recipeController));
router.get('/', recipeController.getAllRecipes.bind(recipeController));
router.get('/:id', recipeController.getRecipeById.bind(recipeController));
router.put('/:id', recipeController.updateRecipe.bind(recipeController));
router.delete('/:id', recipeController.deleteRecipe.bind(recipeController));

module.exports = router;
