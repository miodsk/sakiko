import { createBrowserRouter } from 'react-router'
import RootLayout from './RootLayout'
import Home from './pages/Home'
import Thread from './pages/Thread'
import MCP from './pages/MCP'
import Skill from './pages/Skill'
import Memory from './pages/Memory'

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'thread', Component: Thread },
      { path: 'mcp', Component: MCP },
      { path: 'skill', Component: Skill },
      { path: 'memory', Component: Memory },
    ],
  },
])

export default router
