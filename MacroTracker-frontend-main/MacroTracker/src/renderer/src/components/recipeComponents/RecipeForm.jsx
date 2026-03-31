import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'
import { createRecipe, updateRecipe } from '../../features/recipes/recipesSlice'
import '../../styles/recipeStyles/RecipeForm.css'
import { toast } from 'react-toastify'

function RecipeForm({ onSuccess, initialData = null }) {
  const dispatch = useDispatch()

  const [form, setForm] = useState(
    initialData || {
      name: '',
      servings: '',
      preparationNotes: '',
      instructions: '',
      categoryId: 1 // Placeholder for now
    }
  )

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        servings: initialData.servings || '',
        preparationNotes: initialData.preparationNotes || '',
        instructions: initialData.instructions || '',
        categoryId: initialData.categoryId || 1
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.servings || !form.instructions) {
      toast.warn('Please fill all required fields')
      return
    }

    const formatted = {
      ...form,
      servings: parseInt(form.servings)
    }

    const action = initialData
      ? updateRecipe({ id: initialData.id, data: formatted })
      : createRecipe(formatted)

    dispatch(action)
      .unwrap()
      .then(() => {
        toast.success(initialData ? 'Recipe updated' : 'Recipe added')
        if (onSuccess) onSuccess()
      })
      .catch(() => toast.error('Something went wrong'))
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{initialData ? 'Edit Recipe' : 'Add New Recipe'}</h2>

      <div className="form-group">
        <label>Name*</label>
        <input name="name" value={form.name} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Servings*</label>
        <input
          type="number"
          min="1"
          name="servings"
          value={form.servings}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Preparation Notes</label>
        <textarea
          className="form-notes"
          name="preparationNotes"
          value={form.preparationNotes}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Instructions*</label>
        <textarea name="instructions" value={form.instructions} onChange={handleChange} />
      </div>

      {/* For later implementation */}
      <input type="hidden" name="categoryId" value={form.categoryId} />

      <button className="button-submit" type="submit">
        {initialData ? 'Update Recipe' : 'Add Recipe'}
      </button>
    </form>
  )
}

RecipeForm.propTypes = {
  onSuccess: PropTypes.func.isRequired,
  initialData: PropTypes.object
}

export default RecipeForm
