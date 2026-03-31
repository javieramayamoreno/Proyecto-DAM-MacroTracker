import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../../api/api'

//GET all recipes
export const fetchRecipes = createAsyncThunk(
  'recipes/fetchRecipes',
  async ({ search = '', sort = '' } = {}, thunkAPI) => {
    try {
      const response = await API.get(`/recipes?search=${search}&sort=${sort}`)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Fetch failed')
    }
  }
)

//POST add a recipe
export const createRecipe = createAsyncThunk('recipes/create', async (recipeData, thunkAPI) => {
  try {
    const res = await API.post('/recipes', recipeData)
    return res.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to create recipe')
  }
})

//PUT update a recipe
export const updateRecipe = createAsyncThunk('recipes/update', async ({ id, data }, thunkAPI) => {
  try {
    await API.put(`/recipes/${id}`, data)
    return { id, data }
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to update recipe')
  }
})

// Delete a recipe
export const deleteRecipe = createAsyncThunk('recipes/delete', async (id, thunkAPI) => {
  try {
    await API.delete(`/recipes/${id}`)
    return id
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to delete recipe')
  }
})

//Initial state
const initialState = {
  items: [],
  loading: false,
  error: null,
}

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.items = action.payload
        state.loading = false
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.error = action.payload
        state.loading = false
      })

      .addCase(createRecipe.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(updateRecipe.fulfilled, (state, action) => {
        const index = state.items.findIndex((r) => r.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload.data }
        }
      })
      .addCase(deleteRecipe.fulfilled, (state, action) => {
        state.items = state.items.filter((r) => r.id !== action.payload)
      })
  },
})

export default recipesSlice.reducer
