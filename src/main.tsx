import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import './assets/global/css/index.scss'
import AppRouter from './routes/AppRouter'
import Loader from './components/ui/Loader'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<Loader />}>
      <AppRouter />
    </Suspense>
  </StrictMode>,
)
