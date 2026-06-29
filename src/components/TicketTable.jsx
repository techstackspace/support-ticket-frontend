const STATUSES = ['open', 'in_progress', 'resolved', 'closed']

const TicketTable = ({ tickets, onStatusChange }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-gray-100 text-left">
          {['ID', 'Name', 'Email', 'Subject', 'Priority', 'Status', 'Created', 'Action'].map(h => (
            <th key={h} className="border px-3 py-2">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tickets.map(t => (
          <tr key={t.id} className="border-b hover:bg-gray-50">
            <td className="border px-3 py-2">{t.id}</td>
            <td className="border px-3 py-2">{t.name}</td>
            <td className="border px-3 py-2">{t.email}</td>
            <td className="border px-3 py-2">{t.subject}</td>
            <td className="border px-3 py-2 capitalize">{t.priority}</td>
            <td className="border px-3 py-2 capitalize">{t.status?.replace('_', ' ')}</td>
            <td className="border px-3 py-2">{new Date(t.created_at).toLocaleDateString()}</td>
            <td className="border px-3 py-2">
              <select
                value={t.status}
                onChange={(e) => onStatusChange(t.id, e.target.value)}
                className="border rounded p-1 text-sm"
              >
                {STATUSES.map(s => (
                  <option key={s} value={s}>{s.replace('_', ' ')}</option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {tickets.length === 0 && <p className="text-center py-6 text-gray-500">No tickets found.</p>}
  </div>
)

export default TicketTable
