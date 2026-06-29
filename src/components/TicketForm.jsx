import { useState } from 'react'
import { createTicket } from '../services/api'

const TicketForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', description: '', priority: 'low' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await createTicket(form)
      onSuccess(res.data.ticketId)
      setForm({ name: '', email: '', subject: '', description: '', priority: 'low' })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit ticket')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-lg mx-auto p-6">
      <h2 className="text-xl font-semibold">Submit a Support Ticket</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required className="border p-2 w-full rounded" />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className="border p-2 w-full rounded" />
      <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required className="border p-2 w-full rounded" />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required rows={4} className="border p-2 w-full rounded" />
      <select name="priority" value={form.priority} onChange={handleChange} className="border p-2 w-full rounded">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded w-full disabled:opacity-50">
        {loading ? 'Submitting...' : 'Submit Ticket'}
      </button>
    </form>
  )
}

export default TicketForm
