import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ProductForm from './ProductForm.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProductForm />
  </StrictMode>,
)
