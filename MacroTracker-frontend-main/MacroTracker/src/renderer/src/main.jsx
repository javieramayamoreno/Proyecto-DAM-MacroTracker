import ReactDOM from 'react-dom/client'
import App from './App'
import { Provider } from 'react-redux'
import { store } from './store/store'
import AuthProvider from './context/AuthProvider'
import { BrowserRouter } from 'react-router-dom'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    {/* AuthProvider wraps App (his children) 
    so all inside AuthProvider have access to AuthContext */}
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </Provider>
)
