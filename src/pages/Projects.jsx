import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects')
        setProjects(res.data)
      } catch (err) {
        console.error(err)
        setError('Failed to load projects.')
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  if (loading) return <div className="p-6">Loading projects...</div>
  if (error) return <div className="p-6 text-red-500">{error}</div>

  const canManage = user && ['admin', 'manager'].includes(user.role)

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Projects</h1>
        {canManage && (
          <button
            onClick={() => alert('TODO: Add Project modal')}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Project
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found.</p>
      ) : (
        <div className="grid gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => navigate(`/projects/${p.id}`)}
              className="cursor-pointer bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-all border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{p.title}</h2>
                  <p className="text-gray-600 text-sm mt-1">{p.description}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    Created on {new Date(p.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                    Members: {p.member_ids?.length || 0}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
