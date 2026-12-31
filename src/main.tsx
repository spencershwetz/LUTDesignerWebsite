import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { inject } from '@vercel/analytics'

inject()

const root = document.getElementById('root')!
const path = location.pathname.replace(/\/(?:index\.html)?$/, '') || '/'
const app = <StrictMode><App path={path} /></StrictMode>

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
