import { render, screen, fireEvent } from "@testing-library/react"
import { DeletePropertyDialog } from "./delete-property-dialog"
import { Property } from "@/lib/mock-data"

const mockProperty: Property = {
  id: "1",
  title: "Test Property",
  price: 100000,
  location: "Test Location",
  beds: 2,
  baths: 1,
  area: 100,
  images: [],
  status: "For Sale",
  badge: "None",
  type: "House",
  description: "Test Description",
  amenities: [],
}

describe("DeletePropertyDialog", () => {
  it("renders correctly when open", () => {
    render(
      <DeletePropertyDialog
        property={mockProperty}
        open={true}
        onOpenChange={() => {}}
        onConfirm={() => {}}
      />
    )

    expect(screen.getByRole("heading", { name: /Delete Property/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Delete Property/i })).toBeInTheDocument()
    expect(screen.getByText(/Are you sure you want to delete/i)).toBeInTheDocument()
    expect(screen.getByText(mockProperty.title)).toBeInTheDocument()
  })

  it("calls onConfirm when delete button is clicked", () => {
    const onConfirm = jest.fn()
    render(
      <DeletePropertyDialog
        property={mockProperty}
        open={true}
        onOpenChange={() => {}}
        onConfirm={onConfirm}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: /Delete Property/i }))
    expect(onConfirm).toHaveBeenCalledWith(mockProperty.id)
  })

  it("calls onOpenChange when cancel button is clicked", () => {
    const onOpenChange = jest.fn()
    render(
      <DeletePropertyDialog
        property={mockProperty}
        open={true}
        onOpenChange={onOpenChange}
        onConfirm={() => {}}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: /Cancel/i }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("renders nothing when property is null", () => {
    const { container } = render(
      <DeletePropertyDialog
        property={null}
        open={true}
        onOpenChange={() => {}}
        onConfirm={() => {}}
      />
    )

    expect(container).toBeEmptyDOMElement()
  })
})
