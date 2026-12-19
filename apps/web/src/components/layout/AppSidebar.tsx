import { NavLink } from 'react-router-dom'

export function AppSidebar() {
  return (
    <aside className="app-sidebar">
      <p className="sidebar-heading">Workspace</p>
      <nav aria-label="Primary navigation" className="sidebar-nav">
        <NavLink
          className={({ isActive }) =>
            isActive ? 'nav-link is-active' : 'nav-link'
          }
          to="/dashboard"
        >
          <span aria-hidden="true" className="nav-indicator" />
          Dashboard
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? 'nav-link is-active' : 'nav-link'
          }
          to="/users"
        >
          <span aria-hidden="true" className="nav-indicator" />
          Team members
        </NavLink>
      </nav>
    </aside>
  )
}
