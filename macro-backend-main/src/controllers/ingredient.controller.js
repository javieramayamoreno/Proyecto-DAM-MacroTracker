const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create ingrediente
const createIngredient = async (req, res) => {
    try {
      const { name, calories, protein, carbs, fats, fiber, salt } = req.body;
  
      const ingredient = await prisma.ingredient.create({
        data: {
          name,
          calories,
          protein,
          carbs,
          fats,
          fiber,
          salt,
          userId: req.user.id, // obtained from token
        },
      });
  
      res.status(201).json(ingredient);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error when creating ingredient' });
    }
  };

  // Get all demo ingredients
const getDemoIngredients = async (req, res) => {
  try {
    const ingredients = await prisma.ingredient.findMany({
      where: {
        isDemo: true,
        deleted: false
      }
    });

    res.json(ingredients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error getting demo ingredients' });
  }
};

  // Get all ingredients associated to the user
const getIngredients = async (req, res) => {
  try {
    const { search = "", sort = "" } = req.query;

    const ingredients = await prisma.ingredient.findMany({
      where: {
        userId: req.user.id,
        deleted: false,
        name: {
          contains: search,
          mode: 'insensitive'
        }
      },
      orderBy: sort ? {
        [sort]: 'desc'
      } : undefined
    });

    res.json(ingredients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error when getting ingredients' });
  }
};


  // Get ingredient by ID
const getIngredientById = async (req, res) => {
    const id = parseInt(req.params.id);
    try {
      const ingredient = await prisma.ingredient.findFirst({
        where: {
          id,
          userId: req.user.id,
          deleted: false,
        },
      });
  
      if (!ingredient) return res.status(404).json({ message: 'Ingredient not found' });
  
      res.json(ingredient);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error when getting ingredient by id' });
    }
  };

  // Update ingredient
const updateIngredient = async (req, res) => {
    const id = parseInt(req.params.id);
    const { name, calories, protein, carbs, fats, fiber, salt } = req.body;
  
    try {
      const ingredient = await prisma.ingredient.updateMany({
        where: {
          id,
          userId: req.user.id,
          deleted: false,
          isDemo: false,
        },
        data: {
          name,
          calories,
          protein,
          carbs,
          fats,
          fiber,
          salt,
        },
      });
  
      if (ingredient.count === 0) return res.status(404).json({ message: 'Ingredient not found or not editable' });
  
      res.json({ message: 'Ingredient updated' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error updating ingredient' });
    }
  };

  // Delete (soft deleted)
const deleteIngredient = async (req, res) => {
    const id = parseInt(req.params.id);
  
    try {
      const ingredient = await prisma.ingredient.updateMany({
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
  
      if (ingredient.count === 0) return res.status(404).json({ message: 'Ingredient not found' });
  
      res.json({ message: 'Ingredient deleted' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error when deleting ingredient' });
    }
  };

  module.exports = {
    createIngredient,
    getDemoIngredients,
    getIngredients,
    getIngredientById,
    updateIngredient,
    deleteIngredient,
  };
  