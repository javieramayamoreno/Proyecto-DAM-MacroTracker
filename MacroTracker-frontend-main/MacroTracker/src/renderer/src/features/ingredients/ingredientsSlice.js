import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../../api/api'

//Async operations for fetch, add, delete and update (createAsyncThunk)
/*Calls to the API using axios and dispatch Redux actions
  based on results.
  It creates an async Redux action with automatica lifecycle
  actions (pending, fulfilled, rejected)*/
export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchIngredients', //Action type prefix
  async ({ search = '', sort = '' } = {}, thunkAPI) => {
    try {
      const response = await API.get(`/ingredients?search=${search}&sort=${sort}`)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Fetch failed')
    }
  }
)

export const addIngredient = createAsyncThunk(
  'ingredients/addIngredient',
  async (ingredientData, thunkAPI) => {
    try {
      const res = await API.post('/ingredients', ingredientData)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Error adding ingredient')
    }
  }
)

export const deleteIngredient = createAsyncThunk(
  'ingredients/deleteIngredient',
  async (id, thunkAPI) => {
    try {
      await API.delete(`/ingredients/${id}`)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Delete failed')
    }
  }
)

export const updateIngredient = createAsyncThunk(
  'ingredients/updateIngredient',
  async ({ id, data }, thunkAPI) => {
    try {
      await API.put(`/ingredients/${id}`, data)
      return { id, data }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Update failed')
    }
  }
)
//Slice to manage state updates from fetching, adding, deleting, updating
const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.loading = true //Show loading spinner
        state.error = null
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.items = action.payload //Save fetched data in items
        state.loading = false
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.loading = false //save error if failed
        state.error = action.payload
      })
      .addCase(addIngredient.fulfilled, (state, action) => {
        state.items.push(action.payload) // add new ingredient to list
      })
      .addCase(addIngredient.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(deleteIngredient.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload)
      })
      .addCase(deleteIngredient.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(updateIngredient.fulfilled, (state, action) => {
        const index = state.items.findIndex((i) => i.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload.data }
        }
      })
      .addCase(updateIngredient.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export default ingredientsSlice.reducer
