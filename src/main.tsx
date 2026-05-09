import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BlogApp } from './BlogApp'
import { BrowserRouter } from 'react-router-dom'
import { UserProvider } from './contexts/UserProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <BlogApp />
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
