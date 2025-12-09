import { useState } from 'react'

function GuestItem({ guest, onToggleConfirm, onToggleRSVP, onRemove, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(guest.name)
  const [editEmail, setEditEmail] = useState(guest.email)

  const handleUpdate = () => {
    if (editName.trim() && editEmail.trim()) {
      onUpdate(guest.id, { name: editName.trim(), email: editEmail.trim() })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditName(guest.name)
    setEditEmail(guest.email)
    setIsEditing(false)
  }

  return (
    <li className={`guest-item ${guest.confirmed ? 'confirmed' : 'unconfirmed'}`}>
      {!isEditing ? (
        <>
          <div className="guest-info">
            <h3>{guest.name}</h3>
            <p>{guest.email}</p>
          </div>
          <div className="guest-actions">
            <button
              className="btn btn-secondary btn-small"
              onClick={() => onToggleConfirm(guest.id)}
            >
              {guest.confirmed ? 'Unconfirm' : 'Confirm'}
            </button>
            <button
              className={`rsvp-toggle ${guest.rsvp ? 'rsvp-yes' : 'rsvp-no'}`}
              onClick={() => onToggleRSVP(guest.id)}
            >
              RSVP: {guest.rsvp ? 'Yes' : 'No'}
            </button>
            <button
              className="btn btn-secondary btn-small"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger btn-small"
              onClick={() => onRemove(guest.id)}
            >
              Remove
            </button>
          </div>
        </>
      ) : (
        <div style={{ width: '100%' }}>
          <div className="edit-form">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
            />
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="Email"
            />
            <div>
              <button className="btn btn-primary btn-small" onClick={handleUpdate}>
                Save
              </button>
              <button className="btn btn-secondary btn-small" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  )
}

export default function GuestList({ guests, onToggleConfirm, onToggleRSVP, onRemove, onUpdate }) {
  if (guests.length === 0) {
    return (
      <div className="empty-state">
        <p>No guests added yet. Add your first guest above!</p>
      </div>
    )
  }

  return (
    <ul className="guest-list">
      {guests.map(guest => (
        <GuestItem
          key={guest.id}
          guest={guest}
          onToggleConfirm={onToggleConfirm}
          onToggleRSVP={onToggleRSVP}
          onRemove={onRemove}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}

