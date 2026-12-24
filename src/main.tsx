import '@fontsource/yeseva-one'
import '@fontsource/patrick-hand'
import '@fontsource-variable/nunito'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { story } from './content/story'

document.documentElement.lang = story.lang

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
