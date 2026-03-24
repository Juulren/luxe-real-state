import React from 'react'

export default function AddPropertyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen pb-20 md:pb-0">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 -mx-4 md:-mx-8 px-4 md:px-8 bg-background/80 backdrop-blur-sm border-b mb-6">
        <div className="flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-4">
             <h1 className="text-xl font-bold text-[#19322F]">Add New Property</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium hover:bg-gray-50 transition-colors">
              Save Draft
            </button>
            <button className="px-4 py-2 rounded-lg bg-[#006655] hover:bg-[#19322F] text-white text-sm font-medium shadow-sm transition-all flex items-center gap-2">
              Save Property
            </button>
          </div>
        </div>
      </div>

      {children}

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl md:hidden z-40 flex gap-3">
        <button className="flex-1 py-3 rounded-lg border border-gray-300 bg-white text-[#19322F] font-medium text-sm">
          Cancel
        </button>
        <button className="flex-1 py-3 rounded-lg bg-[#006655] text-white font-medium text-sm">
          Save
        </button>
      </div>
    </div>
  )
}
