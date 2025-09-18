class RecipeController {
    constructor() {
        this.recipes = require('../data/recipes.json');
    }

    addRecipe(req, res) {
        const newRecipe = req.body;
        const newId = this.recipes.length > 0 ? Math.max(...this.recipes.map(r => r.id)) + 1 : 1;
        newRecipe.id = newId;
        this.recipes.push(newRecipe);
        res.status(201).json(newRecipe);
    }

    getAllRecipes(req, res) {
        res.status(200).json(this.recipes);
    }

    getRecipeById(req, res) {
        const recipeId = parseInt(req.params.id, 10);
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            res.status(200).json(recipe);
        } else {
            res.status(404).json({ message: 'Recipe not found' });
        }
    }

    updateRecipe(req, res) {
        const recipeId = parseInt(req.params.id, 10);
        const recipeIndex = this.recipes.findIndex(r => r.id === recipeId);
        if (recipeIndex !== -1) {
            const updatedRecipe = { ...this.recipes[recipeIndex], ...req.body };
            this.recipes[recipeIndex] = updatedRecipe;
            res.status(200).json(updatedRecipe);
        } else {
            res.status(404).json({ message: 'Recipe not found' });
        }
    }

    deleteRecipe(req, res) {
        const recipeId = parseInt(req.params.id, 10);
        const recipeIndex = this.recipes.findIndex(r => r.id === recipeId);
        if (recipeIndex !== -1) {
            this.recipes.splice(recipeIndex, 1);
            res.status(200).json({ message: 'Recipe deleted successfully' });
        } else {
            res.status(404).json({ message: 'Recipe not found' });
        }
    }
}

module.exports = new RecipeController();