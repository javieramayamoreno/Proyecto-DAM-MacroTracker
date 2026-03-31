import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import RecipeModal from '../components/recipeComponents/RecipeModal'
import RecipeForm from '../components/recipeComponents/RecipeForm'
import RecipeCard from '../components/recipeComponents/RecipeCard'
import { fetchRecipes, deleteRecipe } from '../features/recipes/recipesSlice'
import { toast } from 'react-toastify'
import ConfirmToast from '../components/ConfirmToast'
import '../styles/recipeStyles/Recipes.css'
import logo from '../assets/images/macroRight.png'

function Recipes() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((state) => state.recipes)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('')

  useEffect(() => {
    const handleFocus = () => {
      dispatch(fetchRecipes())
    }

    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchRecipes({ search: searchTerm, sort: sortBy }))
  }, [dispatch, searchTerm, sortBy])

  const handleDelete = (id) => {
    toast.warn(
      <ConfirmToast
        message="Are you sure you want to delete this recipe?"
        onConfirm={() => {
          dispatch(deleteRecipe(id))
            .unwrap()
            .then(() => {
              toast.dismiss()
              toast.success('Recipe deleted')
            })
            .catch(() => {
              toast.dismiss()
              toast.error('Failed to delete')
            })
        }}
        onCancel={() => toast.dismiss()}
        confirmText="Delete"
        cancelText="Cancel"
      />,
      { autoClose: false }
    )
  }

  return (
    <div className="recipes-page">
      <div className="recipes-header">
        <div className="logo-title">
          <img src={logo} alt="MacroTracker Logo" className="logo-img" />
        </div>
        <div>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Order by...</option>
            <option value="calories">Calories</option>
            <option value="protein">Protein</option>
            <option value="carbs">Carbohydrates</option>
            <option value="fats">Fats</option>
          </select>
        </div>
        <button className="add-recipe-btn" onClick={() => setIsModalOpen(true)}>
          + Add Recipe
        </button>
      </div>

      <RecipeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingRecipe(null)
        }}
      >
        <RecipeForm
          initialData={editingRecipe}
          onSuccess={() => {
            setIsModalOpen(false)
            setEditingRecipe(null)
          }}
        />
      </RecipeModal>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="recipe-grid">
        {items.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onEdit={(r) => {
              setEditingRecipe(r)
              setIsModalOpen(true)
            }}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default Recipes
