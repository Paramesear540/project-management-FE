import React, {useEffect, useState} from 'react'
import api from '../services/api'

export default function Users(){
  const [users, setUsers] = useState([])
  useEffect(()=>{ api.get('/users').then(r=>setUsers(r.data)).catch(()=>{}) },[])
  return (
    <div className="mt-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <div className="grid gap-2">
        {users.map(u=> <div key={u.id} className="p-3 bg-white rounded shadow">{u.name} — {u.email} — {u.role}</div>)}
      </div>
    </div>
  )
}
