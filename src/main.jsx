
import { createRoot } from 'react-dom/client'
import './index.css'
// used when we use default export
import App from './App.jsx' 

// used when we use named export
// import {App, App2} from './App.jsx'

createRoot(document.getElementById('root')).render(
  
    <App />
)
