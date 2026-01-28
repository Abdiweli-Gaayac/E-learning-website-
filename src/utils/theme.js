import { loadFromStorage, saveToStorage } from './storage'

const STORAGE_KEY = 'theme' // 'light' | 'dark'

export function getInitialTheme() {
  const saved = loadFromStorage(STORAGE_KEY, null)
  if (saved === 'light' || saved === 'dark') return saved
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

export function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  saveToStorage(STORAGE_KEY, theme)
}

export function toggleTheme(current) {
  const next = current === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  return next
}

