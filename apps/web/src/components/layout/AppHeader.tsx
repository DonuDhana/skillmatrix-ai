import { Link } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="app-header">
      <Link className="brand" to="/dashboard" aria-label="SkillMatrix AI home">
        <span className="brand-mark" aria-hidden="true">
          S
        </span>
        <span className="brand-name">SkillMatrix AI</span>
      </Link>
      <span className="workspace-label">Assessment workspace</span>
    </header>
  )
}
