import PropTypes from 'prop-types'
import '../../styles/recipeStyles/RecipeModal.css'

function RecipeModal({ isOpen, onClose, children }) {
  if (!isOpen) return null

  return (
    <div className="recipe-modal-overlay" onClick={onClose}>
      <div className="recipe-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="recipe-modal-close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  )
}

RecipeModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired
}

export default RecipeModal
