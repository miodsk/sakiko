import { createBrowserRouter } from 'react-router'
import RootLayout from './RootLayout'
import Home from './pages/Home'
import About from './pages/About'

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
    ],
  },
])

export default router
