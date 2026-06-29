import { useEffect, useState } from 'react'
import { getTickets, updateTicketStatus } from '../services/api'
import TicketTable from '../components/TicketTable'

const Admin = () => {
  const [tickets, setTickets] = useState([])
  const [filters, setFilters] = useState({ status: '', priority: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const params = {}
        if (filters.status) params.status = filters.status
        if (filters.priority) params.priority = filters.priority
        const res = await getTickets(params)
        setTickets(res.data)
      } catch {
        setError('Failed to load tickets')
      }
    }

    fetchTickets()
  }, [filters])

  const handleStatusChange = async (id, status) => {
    try {
      await updateTicketStatus(id, status)
      setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t))
    } catch {
      setError('Failed to update status')
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Admin — All Tickets</h2>
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      <div className="flex gap-3 mb-4">
        <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))} className="border rounded p-2 text-sm">
          <option value="">All Statuses</option>
          {['open', 'in_progress', 'resolved', 'closed'].map(s => (
            <option key={s} value={s}>{s.replace('_', ' ')}</option>
          ))}
        </select>
        <select value={filters.priority} onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))} className="border rounded p-2 text-sm">
          <option value="">All Priorities</option>
          {['low', 'medium', 'high'].map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <TicketTable tickets={tickets} onStatusChange={handleStatusChange} />
    </div>
  )
}

export default Admin
