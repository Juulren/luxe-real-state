import { render, screen, fireEvent } from '@testing-library/react';
import { AgentPropertyList } from './agent-property-list';
import { mockProperties } from '@/lib/mock-data';

describe('AgentPropertyList', () => {
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnDelete.mockClear();
  });

  it('renders a list of properties', () => {
    render(<AgentPropertyList properties={mockProperties.slice(0, 3)} />);
    expect(screen.getByText(mockProperties[0].title)).toBeInTheDocument();
    expect(screen.getByText(mockProperties[1].title)).toBeInTheDocument();
    expect(screen.getByText(mockProperties[2].title)).toBeInTheDocument();
  });

  it('displays correct property details', () => {
    render(<AgentPropertyList properties={[mockProperties[0]]} />);
    expect(screen.getByText(mockProperties[0].title)).toBeInTheDocument();
    expect(screen.getByText(mockProperties[0].location)).toBeInTheDocument();
    
    // Find by the container or more specific role to avoid ambiguous "5" match
    const bedsCell = screen.getByText(mockProperties[0].beds.toString(), { selector: 'span' });
    expect(bedsCell).toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', () => {
    render(<AgentPropertyList properties={[mockProperties[0]]} onDelete={mockOnDelete} />);
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockProperties[0]);
  });

  it('renders empty state when no properties are provided', () => {
    render(<AgentPropertyList properties={[]} />);
    expect(screen.getByText(/no properties found/i)).toBeInTheDocument();
  });
});
