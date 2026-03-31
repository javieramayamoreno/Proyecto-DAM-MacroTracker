const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

const testRoutes = require('./routes/test.routes');
app.use('/api/test', testRoutes);

const ingredientRoutes = require('./routes/ingredient.routes');
app.use('/api/ingredients', ingredientRoutes);

const recipeRoutes = require('./routes/recipe.routes');
app.use('/api/recipes', recipeRoutes);

app.get('/', (req, res) => {
  res.send('API is working!');
});

app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});