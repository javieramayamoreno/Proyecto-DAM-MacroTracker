const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/auth.middleware');
const {
  createIngredient,
  getDemoIngredients,
  getIngredients,
  getIngredientById,
  updateIngredient,
  deleteIngredient,
} = require('../controllers/ingredient.controller');

// Todas las rutas están protegidas por token
router.use(verifyToken);

router.post('/', createIngredient);
router.get('/demo', getDemoIngredients);
router.get('/', getIngredients);
router.get('/:id', getIngredientById);
router.put('/:id', updateIngredient);
router.delete('/:id', deleteIngredient);

module.exports = router;