import { useState, useEffect } from 'react'
import GuestForm from './GuestForm'
import GuestList from './GuestList'

function App() {
  const [guests, setGuests] = useState([])

  useEffect(() => {
    console.log('Guests updated:', guests)
  }, [guests])

  const addGuest = (guestData) => {
    const newGuest = {
      id: Date.now(),
      ...guestData
    }
    setGuests(prev => [...prev, newGuest])
    console.log('Adding guest:', newGuest)
  }

  const toggleConfirm = (id) => {
    setGuests(prev => prev.map(guest =>
      guest.id === id ? { ...guest, confirmed: !guest.confirmed } : guest
    ))
  }

  const toggleRSVP = (id) => {
    setGuests(prev => prev.map(guest =>
      guest.id === id ? { ...guest, rsvp: !guest.rsvp } : guest
    ))
  }

  const removeGuest = (id) => {
    setGuests(prev => prev.filter(guest => guest.id !== id))
  }

  const updateGuest = (id, updates) => {
    setGuests(prev => prev.map(guest =>
      guest.id === id ? { ...guest, ...updates } : guest
    ))
  }

  const totalGuests = guests.length
  const confirmedCount = guests.filter(g => g.confirmed).length
  const unconfirmedCount = totalGuests - confirmedCount
  const rsvpYesCount = guests.filter(g => g.rsvp).length
  const rsvpNoCount = totalGuests - rsvpYesCount

  return (
    <div className="app">
      <h1>Event Planner</h1>
      <GuestForm onAddGuest={addGuest} />
      <div className="rsvp-summary">
        <div>Total: {totalGuests}</div>
        <div>Confirmed: {confirmedCount}</div>
        <div>Unconfirmed: {unconfirmedCount}</div>
        <div>RSVP Yes: {rsvpYesCount}</div>
        <div>RSVP No: {rsvpNoCount}</div>
      </div>
      <GuestList
        guests={guests}
        onToggleConfirm={toggleConfirm}
        onToggleRSVP={toggleRSVP}
        onRemove={removeGuest}
        onUpdate={updateGuest}
      />
    </div>
  )
}

export default App

