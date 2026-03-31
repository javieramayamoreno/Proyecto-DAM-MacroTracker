import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addIngredient, updateIngredient } from '../../features/ingredients/ingredientsSlice'
import PropTypes from 'prop-types'
import { toast } from 'react-toastify'
import ConfirmToast from '../ConfirmToast'
import '../../styles/ingredientStyles/IngredientForm.css'

//Callback onSucces to run after a successfull ad or update
//initialData passed when editing if null it's a new ingredient
function IngredientForm({ onSuccess, initialData = null }) {
  const dispatch = useDispatch()

  //If editing, pre-fill the form with initialData
  //else starts empty
  const [form, setForm] = useState(
    initialData || {
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fats: '',
      fiber: '',
      salt: ''
    }
  )

  //Updates the correct field in the form state when any input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const { name, calories, protein, carbs, fats } = form
    const requiredFields = [name, calories, protein, carbs, fats]
    //Checking if any important fields are empty
    const hasEmpty = requiredFields.some(
      (val) => val === '' || val === null || (typeof val === 'string' && val.trim() === '')
    )

    if (hasEmpty) {
      toast.warn('Please fill in all fields')
      return
    }
    //Formating to making sure all fields are the type
    //that they have to be. (Salt and fiber default to 0)
    const formatted = {
      ...form,
      calories: parseFloat(form.calories),
      protein: parseFloat(form.protein),
      carbs: parseFloat(form.carbs),
      fats: parseFloat(form.fats),
      fiber: form.fiber === '' ? 0 : parseFloat(form.fiber),
      salt: form.salt === '' ? 0 : parseFloat(form.salt)
    }
    /*If editing dispatch upadateIngredient
      If adding dispatch addIngredient */
    const action = initialData
      ? updateIngredient({ id: initialData.id, data: formatted })
      : addIngredient(formatted)

    if (initialData) {
      toast.warn(
        <ConfirmToast
          message="Save changes to this ingredient?"
          onConfirm={() => {
            dispatch(action)
              .unwrap()
              .then(() => {
                toast.success('Ingredient updated!')
                if (onSuccess) onSuccess()
              })
              .catch(() => toast.error('Update failed'))
            toast.dismiss()
          }}
          onCancel={() => toast.dismiss()}
          confirmText="Yes, Save"
        />,
        { autoClose: false }
      )
      return
    }
    dispatch(action)
      .unwrap()
      .then(() => {
        const msg = initialData ? 'Ingredient updated!' : 'Ingredient added!'
        toast.success(msg)

        if (onSuccess) {
          onSuccess()
        } else {
          toast.error('Something went wrong')
        }

        setForm({
          name: '',
          calories: '',
          protein: '',
          carbs: '',
          fats: '',
          fiber: '',
          salt: ''
        })
      })
  }

  return (
    <form className="ingredient-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {initialData ? 'Edit Ingredient (100g)' : 'Add New Ingredient (100g)'}
      </h2>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
      </div>

      <div className="nutrient-grid">
        <div className="form-group">
          <label htmlFor="calories">Calories</label>
          <input
            id="calories"
            name="calories"
            type="number"
            value={form.calories}
            onChange={handleChange}
            min={0}
            // step="any"
          />
        </div>

        <div className="form-group">
          <label htmlFor="protein">Protein (g)</label>
          <input
            id="protein"
            name="protein"
            type="number"
            value={form.protein}
            onChange={handleChange}
            min={0}
            step="any"
          />
        </div>

        <div className="form-group">
          <label htmlFor="carbs">Carbs (g)</label>
          <input
            id="carbs"
            name="carbs"
            type="number"
            value={form.carbs}
            onChange={handleChange}
            min={0}
            step="any"
          />
        </div>

        <div className="form-group">
          <label htmlFor="fats">Fats (g)</label>
          <input
            id="fats"
            name="fats"
            type="number"
            value={form.fats}
            onChange={handleChange}
            min={0}
            step="any"
          />
        </div>

        <div className="form-group">
          <label htmlFor="fiber">Fiber (g)</label>
          <input
            id="fiber"
            name="fiber"
            type="number"
            value={form.fiber}
            onChange={handleChange}
            min={0}
            step="any"
          />
        </div>

        <div className="form-group">
          <label htmlFor="salt">Salt (g)</label>
          <input
            id="salt"
            name="salt"
            type="number"
            value={form.salt}
            onChange={handleChange}
            min={0}
            step="any"
          />
        </div>
      </div>

      <button type="submit">{initialData ? 'Update' : 'Add Ingredient'}</button>
    </form>
  )
}

IngredientForm.propTypes = {
  onSuccess: PropTypes.func.isRequired,
  initialData: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    calories: PropTypes.number,
    protein: PropTypes.number,
    carbs: PropTypes.number,
    fats: PropTypes.number,
    fiber: PropTypes.number,
    salt: PropTypes.number
  })
}

export default IngredientForm
