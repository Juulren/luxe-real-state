import { render, screen, fireEvent } from '@testing-library/react'
import { AgentPagination } from './agent-pagination'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
}))

describe('AgentPagination', () => {
  const mockPush = jest.fn()
  const mockPathname = '/agent/dashboard'
  const mockSearchParams = new URLSearchParams()

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (usePathname as jest.Mock).mockReturnValue(mockPathname);
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);
  })

  it('renders current range and total results', () => {
    render(
      <AgentPagination 
        currentPage={1} 
        pageSize={5} 
        totalCount={24} 
      />
    )
    expect(screen.getByText(/showing/i)).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('24')).toBeInTheDocument()
  })

  it('disables previous button on first page', () => {
    render(
      <AgentPagination 
        currentPage={1} 
        pageSize={5} 
        totalCount={24} 
      />
    )
    const prevButton = screen.getByRole('button', { name: /previous/i })
    expect(prevButton).toBeDisabled()
  })

  it('disables next button on last page', () => {
    render(
      <AgentPagination 
        currentPage={5} 
        pageSize={5} 
        totalCount={24} 
      />
    )
    const nextButton = screen.getByRole('button', { name: /next/i })
    expect(nextButton).toBeDisabled()
  })

  it('calls router.push when buttons are clicked', () => {
    render(
      <AgentPagination 
        currentPage={2} 
        pageSize={5} 
        totalCount={24} 
      />
    )
    
    fireEvent.click(screen.getByRole('button', { name: /next/i }))
    expect(mockPush).toHaveBeenCalledWith('/agent/dashboard?page=3')
    
    fireEvent.click(screen.getByRole('button', { name: /previous/i }))
    expect(mockPush).toHaveBeenCalledWith('/agent/dashboard?page=1')
  })
})
