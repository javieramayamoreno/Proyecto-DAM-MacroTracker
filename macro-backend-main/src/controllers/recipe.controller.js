const { PrismaClient } = require('@prisma/client');
const { deleteIngredient } = require('./ingredient.controller');
const prisma = new PrismaClient();

//Create Recipe
const createRecipe = async (req, res) => {
  const { name, servings, preparationNotes, instructions, categoryId } = req.body;

  try {
    const recipe = await prisma.recipe.create({
      data: {
        name,
        servings,
        preparationNotes,
        instructions,
        categoryId,
        userId: req.user.id,
      },
    });

    res.status(201).json(recipe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when creating recipe' });
  }
};

// Get user recipes
const getRecipes = async (req, res) => {
  try {

    const {search = '', sort = ''} = req.query

    const recipes = await prisma.recipe.findMany({
      where: {
        userId: req.user.id,
        deleted: false,
        name: {
          contains: search,
          mode: 'insensitive',
        },
      },
      include: {
        category: true,
        recipeIngredients: {
          include: {
            ingredient: true,
          },
        },
      },
    });

    const formatted = recipes.map((recipe) => {
      const ingredients = recipe.recipeIngredients.map((ri) => {
        const multiplier = ri.quantity / 100;
        return {
          id: ri.ingredient.id,
          name: ri.ingredient.name,
          quantity: ri.quantity,
          calories: ri.ingredient.calories * multiplier,
          protein: ri.ingredient.protein * multiplier,
          carbs: ri.ingredient.carbs * multiplier,
          fats: ri.ingredient.fats * multiplier,
          fiber: ri.ingredient.fiber * multiplier,
          salt: ri.ingredient.salt * multiplier,
        };
      });

      const totalMacros = ingredients.reduce(
        (acc, curr) => {
          acc.calories += curr.calories;
          acc.protein += curr.protein;
          acc.carbs += curr.carbs;
          acc.fats += curr.fats;
          acc.fiber += curr.fiber;
          acc.salt += curr.salt;
          return acc;
        },
        { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0, salt: 0 }
      );

      return {
        id: recipe.id,
        name: recipe.name,
        servings: recipe.servings,
        preparationNotes: recipe.preparationNotes, 
        instructions: recipe.instructions,
        category: recipe.category,
        ingredients,
        totalMacros,
      };
    });

    if (sort && ['calories', 'protein', 'carbs', 'fats'].includes(sort)) {
      formatted.sort((a, b) => b.totalMacros[sort] - a.totalMacros[sort]);
    }

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error getting recipes' });
  }
};


// Get recipe by id
const getRecipeById = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const recipe = await prisma.recipe.findFirst({
      where: {
        id,
        userId: req.user.id,
        deleted: false,
      },
      include: {
        category: true,
        recipeIngredients: {
          include: {
            ingredient: true,
          },
        },
      },
    });

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Formating response
    // Calculate total macros
    let total = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
      salt: 0
    };

    const formattedIngredients = recipe.recipeIngredients.map((ri) => {
      const { ingredient, quantity } = ri;

      const multiplier = quantity / 100;

      const calculated = {
        id: ingredient.id,
        name: ingredient.name,
        quantity,
        calories: ingredient.calories * multiplier,
        protein: ingredient.protein * multiplier,
        carbs: ingredient.carbs * multiplier,
        fats: ingredient.fats * multiplier,
        fiber: ingredient.fiber * multiplier,
        salt: ingredient.salt * multiplier
      };

      // Add to totals
      total.calories += calculated.calories;
      total.protein += calculated.protein;
      total.carbs += calculated.carbs;
      total.fats += calculated.fats;
      total.fiber += calculated.fiber;
      total.salt += calculated.salt;

      return calculated;
    });

    res.json({
      id: recipe.id,
      name: recipe.name,
      servings: recipe.servings,
      preparationNotes: recipe.preparationNotes,
      instructions: recipe.instructions,
      category: recipe.category,
      ingredients: formattedIngredients,
      totalMacros: total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when getting recipe' });
  }
};

// Update recipe
const updateRecipe = async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, servings, preparationNotes, instructions, categoryId } = req.body;

  try {
    const recipe = await prisma.recipe.updateMany({
      where: {
        id,
        userId: req.user.id,
        deleted: false,
        isDemo: false,
      },
      data: {
        name,
        servings,
        preparationNotes,
        instructions,
        categoryId,
      },
    });

    if (recipe.count === 0) return res.status(404).json({ message: 'Recipe not found or not editable' });

    res.json({ message: 'Recipe updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when updating recipe' });
  }
};

// Delete recipe (soft delete)
const deleteRecipe = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const recipe = await prisma.recipe.updateMany({
      where: {
        id,
        userId: req.user.id,
        deleted: false,
        isDemo: false,
      },
      data: {
        deleted: true,
      },
    });

    if (recipe.count === 0) return res.status(404).json({ message: 'Recipe not found' });

    res.json({ message: 'Recipe deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when deleting recipe' });
  }
};

// Add ingredients to a Recipe
const addIngredientsToRecipe = async (req, res) => {
  const recipeId = parseInt(req.params.id);
  const { ingredients } = req.body;

  // ingredients = [{ ingredientId: 1, quantity: 150 }, {...}]

  try {
    // Verify that is the recipe from the user
    const recipe = await prisma.recipe.findFirst({
      where: {
        id: recipeId,
        userId: req.user.id,
        deleted: false
      }
    });

    if (!recipe) return res.status(404).json({ message: 'Recipe not found or you are not the owner of this recipe' });

    // Create entries to the intermidiate table
    const created = await Promise.all(
      ingredients.map(({ ingredientId, quantity }) =>
        prisma.recipeIngredient.create({
          data: {
            recipeId,
            ingredientId,
            quantity
          }
        })
      )
    );

    res.status(201).json({ message: 'Ingredients added', created });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when adding ingredients' });
  }
};

//Delete ingredient from recipe
const removeIngredientFromRecipe = async (req, res) => {
  const recipeId = parseInt(req.params.recipeId);
  const ingredientId = parseInt(req.params.ingredientId);

  try {
    // Verify the recipe is from the user
    const recipe = await prisma.recipe.findFirst({
      where: {
        id: recipeId,
        userId: req.user.id,
        deleted: false,
      },
    });

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found or you are not the owner' });
    }

    // Delete intermidate relation
    const deleted = await prisma.recipeIngredient.deleteMany({
      where: {
        recipeId,
        ingredientId,
      },
    });

    if (deleted.count === 0) {
      return res.status(404).json({ message: 'Ingredient not found in this recipe' });
    }

    res.json({ message: 'Ingredient deleted from recipe' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when deleting ingredient from recipe' });
  }
};


module.exports = {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  addIngredientsToRecipe,
  removeIngredientFromRecipe,
};

