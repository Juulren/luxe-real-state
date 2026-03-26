import { render, screen } from '@testing-library/react'
import { BasicInfoSection } from './BasicInfoSection'

describe('BasicInfoSection', () => {
  it('renders the title and fields', () => {
    render(<BasicInfoSection />)
    expect(screen.getByRole('heading', { name: /basic information/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/property title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/property type/i)).toBeInTheDocument()
  })
})
