import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../../components/layout/AppLayout'
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage'
import { LoginPage } from '../../features/auth/pages/LoginPage'
import { RegisterPage } from '../../features/auth/pages/RegisterPage'
import { UsersPage } from '../../features/users/pages/UsersPage'
import { NotFoundPage } from '../../pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'users', element: <UsersPage /> },
    ],
  },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '*', element: <NotFoundPage /> },
])
