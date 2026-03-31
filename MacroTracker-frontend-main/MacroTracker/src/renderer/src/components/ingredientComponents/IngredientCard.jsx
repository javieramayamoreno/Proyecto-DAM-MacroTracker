import '../../styles/ingredientStyles/IngredientCard.css'
import PropTypes from 'prop-types'
import editIcon from '../../assets/icons/edit.png'
import delIcon from '../../assets/icons/delete.png'

function IngredientCard({ ingredient, onEdit, onDelete }) {
  return (
    <div className="ingredient-card">
      <h3>{ingredient.name} (100g)</h3>
      <p>
        <strong>Calories:</strong> {ingredient.calories}
      </p>

      <div className="nutrient-grid">
        <p>Protein: {ingredient.protein}g</p>
        <p>Carbs: {ingredient.carbs}g</p>
        <p>Fats: {ingredient.fats}g</p>
        <p>Fiber: {ingredient.fiber}g</p>
        <p>Salt: {ingredient.salt}g</p>
      </div>

      <div className="ingredient-actions">
        <button className="edit-btn" onClick={() => onEdit(ingredient)}>
          <img src={editIcon} alt="" className="edit-icon" />
        </button>
        <button className="delete-btn" onClick={() => onDelete(ingredient.id)}>
          <img src={delIcon} alt="" className="del-icon" />
        </button>
      </div>
    </div>
  )
}

IngredientCard.propTypes = {
  ingredient: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    calories: PropTypes.number,
    protein: PropTypes.number,
    carbs: PropTypes.number,
    fats: PropTypes.number,
    fiber: PropTypes.number,
    salt: PropTypes.number
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
}

export default IngredientCard
