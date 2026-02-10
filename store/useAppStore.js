// import { create } from 'zustand'

// export const useAppStore = create((set) => ({
//   user: null,
//   documents: [],
//   setUser: (user) => set({ user }),
//   setDocuments: (docs) => set({ documents: docs })
// }))

import { create } from 'zustand'

export const useAppStore = create((set) => ({
  user: null,
  summaries: [],
  setUser: (u) => set({ user: u }),
  setSummaries: (s) => set({ summaries: s }),
}))
