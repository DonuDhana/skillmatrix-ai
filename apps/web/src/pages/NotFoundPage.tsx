import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">404 - PAGE NOT FOUND</p>
      <h1>This page isn&apos;t here.</h1>
      <p className="page-description">
        The address may be incorrect, or the page may have moved.
      </p>
      <Link className="primary-link" to="/dashboard">
        Go to dashboard
      </Link>
    </main>
  )
}
