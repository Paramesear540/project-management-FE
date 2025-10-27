import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Nav() {
  const { user, logout } = useAuth()
  const nav = useNavigate()

  const isAdmin = user?.role?.name?.toLowerCase() === 'admin'

  return (
    <nav className="bg-white shadow p-4">
      <div className="container flex justify-between items-center">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold text-blue-700 hover:text-blue-900">
            PM App
          </Link>

          {user && (
            <>
              <Link
                to="/projects"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Projects
              </Link>

              {/* Admin-only link */}
              {isAdmin && (
                <Link
                  to="/users"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  Users
                </Link>
              )}
            </>
          )}
        </div>

        {/* Right section */}
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-800">
                {user.name} ({user.role?.name})
              </span>
              <button
                onClick={() => {
                  logout()
                  nav('/login')
                }}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
