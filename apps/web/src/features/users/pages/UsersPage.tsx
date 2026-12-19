export function UsersPage() {
  return (
    <div className="page-content">
      <div className="page-heading">
        <p className="eyebrow">WORKSPACE</p>
        <h1>Team members</h1>
        <p className="page-description">
          Manage the people who make up your organization.
        </p>
      </div>
      <section aria-labelledby="users-placeholder-title" className="empty-state">
        <span aria-hidden="true" className="empty-state-mark">
          TM
        </span>
        <h2 id="users-placeholder-title">User management is coming soon</h2>
        <p>
          Team member data will appear here when the user management features
          are connected.
        </p>
      </section>
    </div>
  )
}
