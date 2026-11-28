import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const renderAt = (path: string) => {
  window.history.pushState({}, '', path)
  render(<App />)
}

describe('App routes', () => {
  it('renders the projects page at /projects', async () => {
    renderAt('/projects')
    expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeInTheDocument()
    expect(await screen.findByRole('group', { name: 'Filter projects by tag' })).toBeInTheDocument()
  })

  it('renders the contact page at /contact', () => {
    renderAt('/contact')
    expect(screen.getByRole('heading', { level: 1, name: 'Say hello' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /@/ })).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })

  it('renders the about page at /about and marks it active in the main nav', () => {
    renderAt('/about')
    expect(screen.getByRole('heading', { level: 1, name: 'About me' })).toBeInTheDocument()
    const mainNav = screen.getByRole('navigation', { name: 'Main' })
    const aboutLink = within(mainNav).getByRole('link', { name: 'About' })
    expect(aboutLink).toHaveAttribute('href', '/about')
    expect(aboutLink).toHaveAttribute('aria-current', 'page')
  })

  it('renders the shared header and footer around each page', () => {
    renderAt('/cv')
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('switches the certificates page between grid and wall views', async () => {
    renderAt('/certificates')
    expect(screen.getByRole('heading', { level: 2, name: 'React Essential Training' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Wall' }))
    expect(screen.getByRole('button', { name: 'Wall' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('heading', { name: 'React Essential Training' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /React Essential Training/ })).toBeInTheDocument()
  })

  it('renders the not found page for unknown paths', () => {
    renderAt('/does-not-exist')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByText('/does-not-exist')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
  })
})
