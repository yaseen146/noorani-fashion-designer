import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { prepare } from './app/prepare'
import './index.css'
async function start() {
  history.scrollRestoration = 'manual'
  const root = document.getElementById('root')!
  const { content, locale, page } = await prepare(location.pathname)
  const tree = <BrowserRouter>{content}</BrowserRouter>
  if (root.dataset.route === locale + '/' + page) hydrateRoot(root, tree)
  else createRoot(root).render(tree)
}
void start()
