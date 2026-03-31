import { render, screen, fireEvent } from "@testing-library/react"
import { AgentDashboardActions } from "./agent-dashboard-actions"
import { useRouter } from "next/navigation"

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}))

describe("AgentDashboardActions", () => {
  it("renders Filter and Add buttons", () => {
    render(<AgentDashboardActions />)
    expect(screen.getByText(/Filter/i)).toBeInTheDocument()
    expect(screen.getByText(/Add New Property/i)).toBeInTheDocument()
  })

  it("navigates to add property page on click", () => {
    const push = jest.fn()
    ;(useRouter as jest.Mock).mockReturnValue({ push })
    render(<AgentDashboardActions />)
    
    fireEvent.click(screen.getByText(/Add New Property/i))
    expect(push).toHaveBeenCalledWith("/agent/properties/add")
  })
})
