import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/projects/${id}`)
      .then(res => setProject(res.data))
      .catch(err => console.error('Error loading project', err))
  }, [id])

  if (!project) return <div className="p-6">Loading project details...</div>

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{project.title}</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded"
        >
          ← Back
        </button>
      </div>

      {/* Description */}
      {project.description && (
        <p className="text-gray-700 mb-6">{project.description}</p>
      )}

      {/* Members Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Team Members</h2>
        {project.members?.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {project.members.map(m => (
              <li key={m.id} className="py-2">
                <div className="font-medium text-gray-900">
                  {m.username} <span className="text-sm text-gray-500">({m.role?.name})</span>
                </div>
                <div className="text-sm text-gray-600">{m.email}</div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No members assigned yet.</p>
        )}
      </div>

      {/* Tasks Section */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-3">Tasks</h2>
        {project.tasks?.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {project.tasks.map(t => (
              <li key={t.id} className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-900">{t.title}</div>
                  <div className="text-sm text-gray-600">
                    Status: <span className="font-semibold">{t.status}</span>
                    {t.due_date && (
                      <span className="ml-2 text-gray-500">
                        • Due: {new Date(t.due_date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  {user && (user.role === 'admin' || user.role === 'manager') && (
                    <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                      Edit
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No tasks yet for this project.</p>
        )}
      </div>
    </div>
  )
}
