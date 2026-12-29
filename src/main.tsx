import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './atlas.css'
import './exhibition.css'

const root = document.getElementById('root')!
const story = root.dataset.measure
if (story) {
  // Leave the pre-rendered story in place while its interactive controls load.
  import('./measure/MeasurePage').then(({default: Page}) => {
    hydrateRoot(root, <StrictMode><Page id={story} /></StrictMode>)
  })
} else {
  createRoot(root).render(<StrictMode><App /></StrictMode>)
}
