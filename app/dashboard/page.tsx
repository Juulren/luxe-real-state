export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <nav aria-label="sidebar" className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <h2 className="text-xl font-bold">LuxeEstate</h2>
        </div>
        {/* Sidebar content will go here */}
      </nav>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Property Management Dashboard</h1>
        {/* Main dashboard content will go here */}
      </main>
    </div>
  )
}
