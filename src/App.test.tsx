import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

const renderAt = (path: string) => {
  window.history.pushState({}, '', path)
  render(<App />)
}

describe('App routes', () => {
  it('renders the projects page at /projects', () => {
    renderAt('/projects')
    expect(screen.getByText('Projects coming soon')).toBeInTheDocument()
  })

  it('renders the contact page at /contact', () => {
    renderAt('/contact')
    expect(screen.getByText('Contact me coming soon')).toBeInTheDocument()
  })

  it('renders the about page at /about and links to it from the header', () => {
    renderAt('/about')
    expect(screen.getByText('About me coming soon')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about')
  })
})
