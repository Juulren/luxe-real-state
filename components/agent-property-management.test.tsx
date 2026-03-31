import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { AgentPropertyManagement } from "./agent-property-management"
import { deleteProperty } from "../lib/user-actions"
import { useRouter } from "next/navigation"
import { Property } from "../lib/mock-data"

jest.mock("../lib/user-actions", () => ({
  deleteProperty: jest.fn(),
}))

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(() => "/test"),
  useSearchParams: jest.fn(() => new URLSearchParams()),
}))

const mockProperties = [
  {
    id: "1",
    title: "Prop 1",
    price: 100000,
    location: "Loc 1",
    beds: 1,
    baths: 1,
    area: 50,
    images: ["/img1.jpg"],
    status: "Active",
    badge: "None",
    type: "House",
  },
]

describe("AgentPropertyManagement", () => {
  it("renders property list and pagination", () => {
    (useRouter as jest.Mock).mockReturnValue({ refresh: jest.fn() })
    render(
      <AgentPropertyManagement
        properties={mockProperties as unknown as Property[]}
        totalCount={1}
        currentPage={1}
        pageSize={5}
      />
    )

    expect(screen.getByText("Prop 1")).toBeInTheDocument()
    expect(screen.getByText(/Showing/)).toBeInTheDocument()
  })

  it("opens delete dialog when delete button is clicked", () => {
    (useRouter as jest.Mock).mockReturnValue({ refresh: jest.fn() })
    render(
      <AgentPropertyManagement
        properties={mockProperties as unknown as Property[]}
        totalCount={1}
        currentPage={1}
        pageSize={5}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: /Delete/i }))
    expect(screen.getByRole("heading", { name: /Delete Property/i })).toBeInTheDocument()
  })

  it("calls deleteProperty and refreshes on confirm", async () => {
    const refresh = jest.fn()
    ;(useRouter as jest.Mock).mockReturnValue({ refresh })
    ;(deleteProperty as jest.Mock).mockResolvedValue(null)

    render(
      <AgentPropertyManagement
        properties={mockProperties as unknown as Property[]}
        totalCount={1}
        currentPage={1}
        pageSize={5}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: /Delete/i }))
    
    // The dialog button also has "Delete Property" text
    const confirmButton = screen.getByRole("button", { name: /^Delete Property$/i })
    fireEvent.click(confirmButton)

    await waitFor(() => {
      expect(deleteProperty).toHaveBeenCalledWith("1")
      expect(refresh).toHaveBeenCalled()
    })
  })
})
