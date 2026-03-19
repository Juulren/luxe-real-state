import { mockProperties, mockInquiries } from './mock-data'

describe('mock-data', () => {
  it('contains at least 25 properties', () => {
    expect(mockProperties.length).toBeGreaterThanOrEqual(25)
  })

  it('each property has at least one image', () => {
    mockProperties.forEach((property) => {
      expect(property.images.length).toBeGreaterThanOrEqual(1)
      expect(typeof property.images[0]).toBe('string')
    })
  })

  it('contains inquiries', () => {
    expect(mockInquiries.length).toBeGreaterThanOrEqual(1)
  })
})
