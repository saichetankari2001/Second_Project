import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FeaturedProject } from './FeaturedProject'

describe('FeaturedProject', () => {
  it('renders the restaurant ordering case study with its tech tags', () => {
    render(<FeaturedProject />)
    expect(
      screen.getByRole('heading', { name: /Restaurant Ordering & Staff Management System/ })
    ).toBeInTheDocument()
    expect(screen.getByText('React Native')).toBeInTheDocument()
    expect(screen.getByText('Firebase')).toBeInTheDocument()
    expect(
      screen.getByText(/three-app ordering ecosystem/i)
    ).toBeInTheDocument()
  })

  it('links to the project\'s GitHub repo, like the other project cards', () => {
    render(<FeaturedProject />)
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      'https://github.com/saichetankari2001/tjs-kebab-centre'
    )
  })
})
