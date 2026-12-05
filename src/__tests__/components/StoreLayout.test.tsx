import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

vi.mock('../../contexts/useAuth', () => ({
  useAuth: vi.fn(),
}))

const mockNavigate = vi.hoisted(() => vi.fn())
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

import StoreLayout from '../../components/StoreLayout'
import { useAuth } from '../../contexts/useAuth'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mockUseAuth = useAuth as any

const renderLayout = (path = '/store/1/stats/current-quarter') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/store/:id/*" element={<StoreLayout />}>
          <Route path="*" element={<div>page content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

describe('StoreLayout', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({ logout: vi.fn() })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders brand title', () => {
    renderLayout()
    expect(screen.getByText('Shopify Accountancy')).toBeInTheDocument()
  })

  it('renders "Mes boutiques" link back to /', () => {
    renderLayout()
    expect(
      screen.getByRole('link', { name: /mes boutiques/i }),
    ).toHaveAttribute('href', '/')
  })

  it('calls logout and navigates to /login when logout is clicked', () => {
    const mockLogout = vi.fn()
    mockUseAuth.mockReturnValue({ logout: mockLogout })
    renderLayout()
    fireEvent.click(screen.getByRole('button', { name: /se déconnecter/i }))
    expect(mockLogout).toHaveBeenCalled()
    expect(mockNavigate).toHaveBeenCalledWith('/login')
  })

  it('renders outlet content', () => {
    renderLayout()
    expect(screen.getByText('page content')).toBeInTheDocument()
  })

  it('shows the three section tabs', () => {
    renderLayout()
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Statistiques' })).toHaveAttribute(
      'href',
      '/store/1/stats/current-quarter',
    )
    expect(screen.getByRole('link', { name: 'Données' })).toHaveAttribute(
      'href',
      '/store/1/config/orders',
    )
    expect(screen.getByRole('link', { name: 'Fiscalité' })).toHaveAttribute(
      'href',
      '/store/1/config/royalties',
    )
  })

  it('marks the current section tab', () => {
    renderLayout()
    expect(screen.getByRole('link', { name: 'Statistiques' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('link', { name: 'Données' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('shows the statistics pages as sub-navigation', () => {
    renderLayout()
    expect(
      screen.getByRole('link', { name: 'Trimestre actuel' }),
    ).toHaveAttribute('href', '/store/1/stats/current-quarter')
    expect(
      screen.getByRole('link', { name: 'Trimestre actuel' }),
    ).toHaveAttribute('aria-current', 'page')
    expect(
      screen.getByRole('link', { name: 'Évolution par trimestre' }),
    ).toHaveAttribute('href', '/store/1/stats/all-time')
    expect(screen.getByRole('link', { name: 'Produits' })).toHaveAttribute(
      'href',
      '/store/1/stats/products',
    )
    expect(
      screen.queryByRole('link', { name: 'Achat' }),
    ).not.toBeInTheDocument()
  })

  it('shows the data pages when on a data route', () => {
    renderLayout('/store/1/config/purchases')
    expect(screen.getByRole('link', { name: 'Achat' })).toHaveAttribute(
      'href',
      '/store/1/config/purchases',
    )
    expect(screen.getByRole('link', { name: 'Commandes' })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Transactions bancaires' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Caisse' })).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Trimestre actuel' }),
    ).not.toBeInTheDocument()
  })

  it('shows the fiscal pages when on a fiscal route', () => {
    renderLayout('/store/1/config/taxes')
    expect(screen.getByRole('link', { name: 'Redevance' })).toHaveAttribute(
      'href',
      '/store/1/config/royalties',
    )
    expect(screen.getByRole('link', { name: 'Impôts' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })
})
