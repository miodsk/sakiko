import { create } from 'zustand'

interface Thread {
  id: string
  name?: string
}

interface UserState {
  threadId: string | null
  threads: string[]
  setThreadId: (id: string | null) => void
  fetchThreads: () => Promise<void>
  deleteThread: (id: string) => Promise<void>
}

export const useUserStore = create<UserState>()((set, get) => ({
  threadId: null,
  threads: [],
  setThreadId: (id) => set({ threadId: id }),
  fetchThreads: async () => {
    const res = await fetch('http://localhost:4002/threads')
    const data = await res.json()
    set({ threads: data.threads })
  },
  deleteThread: async (id) => {
    await fetch(`http://localhost:4002/threads/${id}`, { method: 'DELETE' })
    const { threadId, threads } = get()
    if (threadId === id) set({ threadId: null })
    set({ threads: threads.filter((t) => t !== id) })
  },
}))
