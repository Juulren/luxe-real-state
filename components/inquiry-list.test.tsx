import { render, screen } from '@testing-library/react'
import { InquiryList } from './inquiry-list'
import { mockInquiries, mockProperties } from '@/lib/mock-data'

describe('InquiryList', () => {
  it('renders a list of inquiries', () => {
    render(<InquiryList inquiries={mockInquiries} properties={mockProperties} />)
    expect(screen.getByText(mockInquiries[0].userName)).toBeInTheDocument()
    expect(screen.getByText(mockInquiries[1].userName)).toBeInTheDocument()
  })

  it('renders property titles for each inquiry', () => {
    render(<InquiryList inquiries={mockInquiries} properties={mockProperties} />)
    // First inquiry is for Property 1 (The Glass Pavilion)
    // It might appear in the Property cell AND the Message cell, so we use getAllByText
    expect(screen.getAllByText(/the glass pavilion/i).length).toBeGreaterThan(0)
  })
})
