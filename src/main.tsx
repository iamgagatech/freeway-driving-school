import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { Site } from './Site'
import type { PageId } from './pages'

const root = document.getElementById('root')!

hydrateRoot(
  root,
  <StrictMode>
    <Site page={root.dataset.page as PageId} />
  </StrictMode>,
)
