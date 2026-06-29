import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
        <div className="max-w-5wl mx-auto flex justify-between">
            <h1>Support Ticket System</h1>

            <div className="space-x-4">
                <Link to="/">Submit Ticket</Link>
                <Link to="/admin">Admin</Link>
            </div>
        </div>
    </nav>
  )
}

export default Navbar