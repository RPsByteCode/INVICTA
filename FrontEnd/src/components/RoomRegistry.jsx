import { useState } from 'react';

export default function RoomRegistry({ rooms, setRooms }) {
  const [roomId, setRoomId] = useState('');
  const [capacity, setCapacity] = useState('');
  const [roomType, setRoomType] = useState('Theory');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!roomId || !capacity) return;

    const newRoom = {
      id: Date.now().toString(),
      roomId,
      capacity: parseInt(capacity, 10),
      roomType
    };

    setRooms([...rooms, newRoom]);
    setRoomId('');
    setCapacity('');
    setRoomType('Theory');
  };

  const handleRemove = (id) => {
    setRooms(rooms.filter(r => r.id !== id));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
        Room Registry
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
        Where can classes be held? Add available rooms and their capacities.
      </p>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Room ID / Name</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., R-101, Lab-02" 
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Capacity</label>
            <input 
              type="number" 
              className="form-input" 
              placeholder="Max students" 
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              min="1"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Room Type</label>
            <select 
              className="form-input" 
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              style={{ appearance: 'none', background: 'var(--bg-input)' }}
            >
              <option value="Theory">Theory</option>
              <option value="Lab">Lab</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-secondary" style={{ marginTop: '8px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Room
        </button>
      </form>

      {/* Rooms List */}
      {rooms.length > 0 && (
        <div className="item-list">
          {rooms.map(room => (
            <div key={room.id} className="list-item">
              <div className="list-item-content">
                <span className="list-item-title">{room.roomId}</span>
                <div className="list-item-details">
                  <span className="badge">Capacity: {room.capacity}</span>
                  <span className="badge" style={{ 
                    color: room.roomType === 'Lab' ? 'var(--accent-blue)' : 'var(--accent-purple)',
                    background: room.roomType === 'Lab' ? 'var(--accent-blue-glow)' : 'var(--accent-purple-glow)'
                  }}>
                    {room.roomType}
                  </span>
                </div>
              </div>
              <button 
                className="btn-icon" 
                onClick={() => handleRemove(room.id)}
                title="Remove room"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
