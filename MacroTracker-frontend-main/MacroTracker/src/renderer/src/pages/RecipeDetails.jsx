import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import API from '../api/api'
import { useSelector, useDispatch } from 'react-redux'
import { fetchIngredients } from '../features/ingredients/ingredientsSlice'
import ConfirmToast from '../components/ConfirmToast'
import { toast } from 'react-toastify'
import '../styles/recipeStyles/RecipeDetails.css'

function RecipeDetail() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [activeTab, setActiveTab] = useState('recipe')
  const [newIngredientId, setNewIngredientId] = useState('')
  const [quantity, setQuantity] = useState('')
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const allIngredients = useSelector((state) => state.ingredients.items)

  useEffect(() => {
    API.get(`/recipes/${id}`)
      .then((res) => setRecipe(res.data))
      .catch(() => console.error('Failed to load recipe'))
  }, [id])

  useEffect(() => {
    dispatch(fetchIngredients({ search: '', sort: '' }))
  }, [dispatch])

  if (!recipe) return <p>Loading...</p>

  const handleAddIngredient = async () => {
    if (!newIngredientId || !quantity) {
      toast.warn('Please select an ingredient and quantity')
      return
    }

    try {
      await API.post(`/recipes/${id}/ingredients`, {
        ingredients: [
          {
            ingredientId: parseInt(newIngredientId),
            quantity: parseFloat(quantity)
          }
        ]
      })

      toast.success('Ingredient added')
      setNewIngredientId('')
      setQuantity('')

      // Refresh the recipe data
      const updated = await API.get(`/recipes/${id}`)
      setRecipe(updated.data)
    } catch (error) {
      console.error(error)
      toast.error('Failed to add ingredient')
    }
  }

  const handleDeleteIngredient = (ingredientId) => {
    toast.warn(
      <ConfirmToast
        message="Are you sure you want to remove this ingredient from the recipe?"
        onConfirm={async () => {
          try {
            await API.delete(`/recipes/${id}/ingredients/${ingredientId}`)
            toast.dismiss() // Dismiss confirm
            toast.success('Ingredient removed')

            // Refresh recipe
            const updated = await API.get(`/recipes/${id}`)
            setRecipe(updated.data)
          } catch (error) {
            toast.dismiss()
            console.error(error)
            toast.error('Failed to remove ingredient')
          }
        }}
        onCancel={() => toast.dismiss()}
        confirmText="Remove"
        cancelText="Cancel"
      />,
      { autoClose: false }
    )
  }

  return (
    <div className="recipe-detail-page">
      <div className="recipe-detail-wrapper">
        <h1>{recipe.name}</h1>

        <div className="tab-nav">
          <button
            onClick={() => setActiveTab('recipe')}
            className={activeTab === 'recipe' ? 'active' : ''}
          >
            Recipe
          </button>
          <button
            onClick={() => setActiveTab('ingredients')}
            className={activeTab === 'ingredients' ? 'active' : ''}
          >
            Ingredients
          </button>
          <button
            onClick={() => setActiveTab('nutrition')}
            className={activeTab === 'nutrition' ? 'active' : ''}
          >
            Nutrition
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'recipe' && (
            <div className="tab-panel">
              <p>
                <strong>Servings:</strong> {recipe.servings}
              </p>
              <p>
                <strong>Category:</strong> {recipe.category?.name || 'Uncategorized'}
              </p>
              <p>
                <strong>Preparation Notes:</strong> <br /> {recipe.preparationNotes || '—'}
              </p>
              <p>
                <strong>Instructions:</strong> <br /> {recipe.instructions || '—'}
              </p>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="tab-panel">
              {recipe.ingredients?.length ? (
                recipe.ingredients.map((ing) => (
                  <div key={ing.id} className="ingredient-row">
                    <span>
                      {ing.name} – {ing.quantity}g
                    </span>
                    <button
                      className="delete-ingredient-btn"
                      onClick={() => handleDeleteIngredient(ing.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))
              ) : (
                <p>No ingredients yet</p>
              )}
              <div className="add-ingredient-form">
                <input
                  type="number"
                  placeholder="Qty. (g)"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="1"
                />

                <select
                  value={newIngredientId}
                  onChange={(e) => setNewIngredientId(e.target.value)}
                >
                  <option value="">Select ingredient</option>
                  {allIngredients
                    .filter((ing) => !recipe.ingredients.some((ri) => ri.id === ing.id))
                    .map((ing) => (
                      <option key={ing.id} value={ing.id}>
                        {ing.name}
                      </option>
                    ))}
                </select>

                <button onClick={handleAddIngredient}>Add</button>
              </div>
            </div>
          )}

          {activeTab === 'nutrition' && (
            <div className="tab-panel nutrition-panel">
              <h3>Macronutrients (Total)</h3>
              <div className="nutrition-grid">
                <p>
                  <strong>Calories:</strong> {recipe.totalMacros?.calories.toFixed(1)} kcal
                </p>
                <p>
                  <strong>Protein:</strong> {recipe.totalMacros?.protein.toFixed(1)} g
                </p>
                <p>
                  <strong>Carbs:</strong> {recipe.totalMacros?.carbs.toFixed(1)} g
                </p>
                <p>
                  <strong>Fats:</strong> {recipe.totalMacros?.fats.toFixed(1)} g
                </p>
                <p>
                  <strong>Fiber:</strong> {recipe.totalMacros?.fiber.toFixed(1)} g
                </p>
                <p>
                  <strong>Salt:</strong> {recipe.totalMacros?.salt.toFixed(2)} g
                </p>
              </div>
            </div>
          )}
        </div>
        <button className="back-button" onClick={() => navigate('/recipes')}>
          ← Back to Recipes
        </button>
      </div>
    </div>
  )
}

export default RecipeDetail
