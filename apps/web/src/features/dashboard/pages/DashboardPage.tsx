import { Link } from 'react-router-dom'

export function DashboardPage() {
  return (
    <div className="page-content">
      <div className="page-heading">
        <p className="eyebrow">OVERVIEW</p>
        <h1>Welcome to SkillMatrix AI</h1>
        <p className="page-description">
          Your assessment and skill intelligence workspace is ready to grow.
        </p>
      </div>

      <section aria-labelledby="workspace-title" className="welcome-panel">
        <div>
          <p className="panel-kicker">YOUR WORKSPACE</p>
          <h2 id="workspace-title">A clear view of skills starts here.</h2>
          <p>
            This foundation is ready for assessment, team, and skill data when
            the backend features are connected.
          </p>
        </div>
      </section>

      <section aria-labelledby="next-steps-title" className="next-steps">
        <div className="section-heading">
          <h2 id="next-steps-title">Explore your workspace</h2>
          <p>Start with the areas available in this frontend foundation.</p>
        </div>
        <Link className="workspace-card" to="/users">
          <span aria-hidden="true" className="card-mark">
            TM
          </span>
          <span>
            <strong>Team members</strong>
            <span className="card-description">
              User management will be available here.
            </span>
          </span>
          <span aria-hidden="true" className="card-arrow">
            &rarr;
          </span>
        </Link>
      </section>
    </div>
  )
}
