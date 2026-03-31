import PropTypes from 'prop-types'
import '../../styles/recipeStyles/RecipeCard.css'
import { useNavigate } from 'react-router-dom'
import editIcon from '../../assets/icons/edit.png'
import delIcon from '../../assets/icons/delete.png'

function RecipeCard({ recipe, onEdit, onDelete }) {
  const hasIngredients = recipe.ingredients && recipe.ingredients.length > 0
  const macros = recipe.totalMacros || {}
  const navigate = useNavigate()

  return (
    <div className="recipe-card" onClick={() => navigate(`/recipes/${recipe.id}`)}>
      <h3>{recipe.name}</h3>
      <p className="servings">Servings: {recipe.servings}</p>
      {/* <p className="perserving">Per Serving:</p> */}
      {hasIngredients ? (
        <div className="macros-grid">
          <p>
            <strong>Calories:</strong> {macros.calories.toFixed(1)}
          </p>
          <p>
            <strong>Protein:</strong> {macros.protein.toFixed(1)}g
          </p>
          <p>
            <strong>Carbs:</strong> {macros.carbs.toFixed(1)}g
          </p>
          <p>
            <strong>Fats:</strong> {macros.fats.toFixed(1)}g
          </p>
          <p>
            <strong>Fiber:</strong> {macros.fiber.toFixed(1)}g
          </p>
          <p>
            <strong>Salt:</strong> {macros.salt.toFixed(2)}g
          </p>
        </div>
      ) : (
        <p className="no-ingredients">No ingredients added yet.</p>
      )}

      <div className="recipe-actions">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onEdit(recipe)
          }}
          className="edit-btn"
        >
          <img src={editIcon} alt="" className="edit-icon" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(recipe.id)
          }}
          className="delete-btn"
        >
          <img src={delIcon} alt="" className="del-icon" />
        </button>
      </div>
    </div>
  )
}

RecipeCard.propTypes = {
  recipe: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    servings: PropTypes.number.isRequired,
    ingredients: PropTypes.array,
    totalMacros: PropTypes.object
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
}

export default RecipeCard
