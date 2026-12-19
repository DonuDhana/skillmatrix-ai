import { Outlet } from 'react-router-dom'
import { AppHeader } from './AppHeader'
import { AppSidebar } from './AppSidebar'

export function AppLayout() {
  return (
    <div className="app-shell">
      <AppHeader />
      <div className="app-frame">
        <AppSidebar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
