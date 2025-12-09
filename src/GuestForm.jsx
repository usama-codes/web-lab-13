import { useState } from 'react'

export default function GuestForm({ onAddGuest }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim() && email.trim()) {
      onAddGuest({ name: name.trim(), email: email.trim(), confirmed: false, rsvp: false })
      setName('')
      setEmail('')
    }
  }

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter guest name"
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter guest email"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Add Guest
      </button>
    </form>
  )
}

