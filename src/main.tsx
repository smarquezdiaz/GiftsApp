import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GitfsApp } from './GiftsApp.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GitfsApp/>
  </StrictMode>,
)
