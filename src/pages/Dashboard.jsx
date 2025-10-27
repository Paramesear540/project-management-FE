import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/reporting/summary')
        setSummary(res.data)
      } catch (err) {
        console.error('Error loading summary', err)
      } finally {
        setLoading(false)
      }
    }
    fetchSummary()
  }, [])

  if (loading) return <div className="p-6">Loading dashboard...</div>
  if (!summary) return <div className="p-6 text-red-500">Failed to load summary.</div>

  const { totals, completed_tasks, overdue_tasks, overall_progress_percent } = summary

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Totals Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card title="Projects" value={totals.projects} />
        <Card title="Tasks" value={totals.tasks} />
        <Card title="Users" value={totals.users} />
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card title="Completed Tasks" value={completed_tasks} />
        <Card title="Overdue Tasks" value={overdue_tasks} />
        <Card title="Overall Progress" value={`${overall_progress_percent}%`} />
      </div>
    </div>
  )
}

function Card({ title, value }) {
  return (
    <div className="bg-white shadow-sm rounded-2xl p-5 border border-gray-200 text-center">
      <h2 className="text-gray-600 text-sm font-medium">{title}</h2>
      <p className="text-2xl font-semibold text-gray-900 mt-2">{value}</p>
    </div>
  )
}
