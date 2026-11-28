import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom has no matchMedia; this stub lets tests control the
// prefers-color-scheme result and fire change events.
type ChangeListener = (event: MediaQueryListEvent) => void
let prefersDark = false
const listeners = new Set<ChangeListener>()

export const setSystemPrefersDark = (value: boolean) => {
  prefersDark = value
  listeners.forEach(listener => listener({ matches: value } as MediaQueryListEvent))
}

beforeEach(() => {
  prefersDark = false
  listeners.clear()
  window.matchMedia = (query: string) => ({
    get matches() {
      return query.includes('dark') ? prefersDark : false
    },
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: ChangeListener) => listeners.add(listener),
    removeEventListener: (_type: string, listener: ChangeListener) => listeners.delete(listener),
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})
