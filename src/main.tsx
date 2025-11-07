import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { NewsMeta } from "./NewsMeta";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NewsMeta />
    <App />
  </StrictMode>,
)
