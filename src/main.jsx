import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Importações do PrimeFlex (e PrimeReact/Icons, se aplicável)
import 'primeflex/primeflex.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css'; // Exemplo de tema
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    
  </StrictMode>,
)
