import { render, screen, fireEvent } from '@testing-library/react'
import { PropertyFilters } from './property-filters'

describe('PropertyFilters', () => {
  it('renders all filter options', () => {
    const onTypeChange = jest.fn()
    render(<PropertyFilters selectedType="All" onTypeChange={onTypeChange} />)
    
    expect(screen.getByRole('button', { name: /^all$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^house$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^apartment$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^villa$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^penthouse$/i })).toBeInTheDocument()
  })

  it('calls onTypeChange when a filter is clicked', () => {
    const onTypeChange = jest.fn()
    render(<PropertyFilters selectedType="All" onTypeChange={onTypeChange} />)
    
    fireEvent.click(screen.getByRole('button', { name: /^house$/i }))
    expect(onTypeChange).toHaveBeenCalledWith('House')
  })
})
