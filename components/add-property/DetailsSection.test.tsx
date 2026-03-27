import { render, screen, fireEvent, act } from '@testing-library/react'
import { DetailsSection } from './DetailsSection'

describe('DetailsSection', () => {
  it('renders numeric inputs and counters', () => {
    render(<DetailsSection />)
    expect(screen.getByRole('heading', { name: /details/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/area \(m²\)/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/year built/i)).toBeInTheDocument()
    
    // Check for counters
    expect(screen.getByText(/bedrooms/i)).toBeInTheDocument()
    expect(screen.getByText(/bathrooms/i)).toBeInTheDocument()
    expect(screen.getByText(/parking/i)).toBeInTheDocument()
  })

  it('renders amenities checkboxes', () => {
    render(<DetailsSection />)
    expect(screen.getByText(/swimming pool/i)).toBeInTheDocument()
    expect(screen.getByText(/garden/i)).toBeInTheDocument()
    expect(screen.getByText(/air conditioning/i)).toBeInTheDocument()
    expect(screen.getByText(/smart home/i)).toBeInTheDocument()
  })

  it('increments and decrements counters', () => {
    render(<DetailsSection />)
    const bedroomValue = screen.getByLabelText('bedrooms-count')
    const incrementBtn = screen.getByLabelText('increment-bedrooms')
    const decrementBtn = screen.getByLabelText('decrement-bedrooms')
    
    expect(bedroomValue).toHaveValue('3')
    
    act(() => {
      fireEvent.click(incrementBtn)
    })
    expect(screen.getByLabelText('bedrooms-count')).toHaveValue('4')
    
    const newDecrementBtn = screen.getByLabelText('decrement-bedrooms')
    act(() => {
      fireEvent.click(newDecrementBtn)
    })
    expect(screen.getByLabelText('bedrooms-count')).toHaveValue('3')
  })
})
