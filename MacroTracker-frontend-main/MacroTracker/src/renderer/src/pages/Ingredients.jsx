import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchIngredients, deleteIngredient } from '../features/ingredients/ingredientsSlice'
import IngredientForm from '../components/ingredientComponents/IngredientForm'
import IngredientCard from '../components/ingredientComponents/IngredientCard'
import Modal from '../components/ingredientComponents/Modal'
import ConfirmToast from '../components/ConfirmToast'
import { toast } from 'react-toastify'
import '../styles/ingredientStyles/Ingredients.css'
import logo from '../assets/images/macroRight.png'

function Ingredients() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((state) => state.ingredients)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [editingIngredient, setEditingIngredient] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('')

  useEffect(() => {
    dispatch(fetchIngredients({ search: searchTerm, sort: sortBy }))
  }, [dispatch, searchTerm, sortBy])

  const handleDelete = (id) => {
    toast.warn(
      <ConfirmToast
        message="Are you sure you want to delete this ingredient?"
        onConfirm={() => {
          dispatch(deleteIngredient(id))
          toast.dismiss()
        }}
        onCancel={() => toast.dismiss()}
        confirmText="Yes, Delete"
      />,
      { autoClose: false }
    )
  }

  const handleEdit = (ingredient) => {
    setEditingIngredient(ingredient)
    setIsModalOpen(true)
  }

  return (
    <div className="ingredients-page">
      <div className="ingredients-header">
        <div className="logo-title">
          <img src={logo} alt="MacroTracker Logo" className="logo-img" />
          {/* <h1>My Ingredients</h1> */}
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
        <button className="add-button" onClick={() => setIsModalOpen(true)}>
          + Add Ingredient
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingIngredient(null)
        }}
      >
        <IngredientForm
          initialData={editingIngredient}
          onSuccess={() => {
            setIsModalOpen(false)
            setEditingIngredient(null)
          }}
        />
      </Modal>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className="ingredient-grid">
        {items.map((ingredient) => (
          <IngredientCard
            key={ingredient.id}
            ingredient={ingredient}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default Ingredients
