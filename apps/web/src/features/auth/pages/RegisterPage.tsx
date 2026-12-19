import { Link } from 'react-router-dom'

export function RegisterPage() {
  return (
    <main className="auth-page">
      <section aria-labelledby="register-title" className="auth-card">
        <Link className="brand auth-brand" to="/dashboard">
          <span aria-hidden="true" className="brand-mark">
            S
          </span>
          <span className="brand-name">SkillMatrix AI</span>
        </Link>
        <p className="eyebrow">GET STARTED</p>
        <h1 id="register-title">Create an account</h1>
        <p className="page-description">
          Account registration is not connected yet. This page is a placeholder
          for a future feature.
        </p>
        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  )
}
