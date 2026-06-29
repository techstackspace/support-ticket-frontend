import { useState } from 'react'
import TicketForm from '../components/TicketForm'

const Home = () => {
  const [successId, setSuccessId] = useState(null)

  return (
    <div className="p-4">
      {successId && (
        <div className="max-w-lg mx-auto mb-4 p-3 bg-green-100 text-green-800 rounded text-center">
          Ticket #{successId} submitted successfully!
        </div>
      )}
      <TicketForm onSuccess={setSuccessId} />
    </div>
  )
}

export default Home
