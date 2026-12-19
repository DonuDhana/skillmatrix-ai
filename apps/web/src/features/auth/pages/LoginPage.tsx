import { Link } from 'react-router-dom'

export function LoginPage() {
  return (
    <main className="auth-page">
      <section aria-labelledby="login-title" className="auth-card">
        <Link className="brand auth-brand" to="/dashboard">
          <span aria-hidden="true" className="brand-mark">
            S
          </span>
          <span className="brand-name">SkillMatrix AI</span>
        </Link>
        <p className="eyebrow">WELCOME BACK</p>
        <h1 id="login-title">Sign in</h1>
        <p className="page-description">
          Sign-in is not connected yet. Authentication will be added in a
          future feature.
        </p>
        <p className="auth-footer">
          Need an account? <Link to="/register">Create one</Link>
        </p>
      </section>
    </main>
  )
}
