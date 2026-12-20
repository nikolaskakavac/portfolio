import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { pageMetadata, pagePath, resolvePage } from './site.js'

const root = document.getElementById('root')
const page = resolvePage(window.location.pathname)
const key = page.notFound ? '404' : pagePath(page.lang, page.project)
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)

if (root.dataset.page === key && document.documentElement.lang === (page.lang === 'sr' ? 'sr-Latn' : 'en')) {
  hydrateRoot(root, app)
} else {
  document.title = pageMetadata(page).title
  document.documentElement.lang = page.lang === 'sr' ? 'sr-Latn' : 'en'
  createRoot(root).render(app)
}
