const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/auth.middleware');
const {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  addIngredientsToRecipe,
  removeIngredientFromRecipe,
} = require('../controllers/recipe.controller');

router.use(verifyToken);

router.post('/', createRecipe);
router.get('/', getRecipes);
router.get('/:id', getRecipeById);
router.put('/:id', updateRecipe);
router.delete('/:id', deleteRecipe);
router.post('/:id/ingredients', addIngredientsToRecipe);
router.delete('/:recipeId/ingredients/:ingredientId', removeIngredientFromRecipe);

module.exports = router;
