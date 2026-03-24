import React, { useState } from 'react';

const AdminDashboard = ({ generatePayload }) => {
  const [lockedSlots, setLockedSlots] = useState([]);
  const [newLock, setNewLock] = useState({ roomId: '', day: 'Monday', slot: 1 });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationResult, setGenerationResult] = useState(null);

  const handleLoadData = () => {
    // In a real app, this might open a file picker or fetch from an API
    alert("Data loaded successfully from configuration!");
  };

  const handleAddLock = (e) => {
    e.preventDefault();
    if (newLock.roomId) {
      setLockedSlots([...lockedSlots, { ...newLock, id: Date.now() }]);
      setNewLock({ ...newLock, roomId: '', slot: 1 });
    }
  };

  const handleRemoveLock = (id) => {
    setLockedSlots(lockedSlots.filter(lock => lock.id !== id));
  };

  const handleRunGenerator = () => {
    setIsGenerating(true);
    setGenerationResult(null);
    
    // Simulate generation delay
    setTimeout(() => {
      setIsGenerating(false);
      setGenerationResult({
        status: "Success",
        message: "Timetable generated successfully without conflicts.",
        fitnessScore: "98%"
      });
    }, 2000);
  };

  return (
    <div className="glass-card animate-fade-in" style={{ marginTop: '24px' }}>
      <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
        <span className="gradient-text">Admin Dashboard</span>
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Actions Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Global Controls</h3>
          
          <button className="btn btn-secondary" onClick={handleLoadData} style={{ justifyContent: 'flex-start' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            1. Load Input Data
          </button>
          
          <button 
            className="btn btn-primary" 
            onClick={handleRunGenerator} 
            disabled={isGenerating}
            style={{ justifyContent: 'flex-start' }}
          >
            {isGenerating ? (
              <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
                <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            )}
            {isGenerating ? "2. Running Generator..." : "2. Run Timetable Generator"}
          </button>

          {generationResult && (
            <div style={{ marginTop: '16px', padding: '16px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <h4 style={{ color: 'var(--success)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                {generationResult.status}
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{generationResult.message}</p>
              <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Model Fitness: {generationResult.fitnessScore}</p>
            </div>
          )}
        </div>

        {/* Lock Slots Panel */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>3. Lock Certain Slots</h3>
          <form onSubmit={handleAddLock} style={{ display: 'grid', gap: '12px', marginBottom: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Room / Section ID (e.g. R101)"
                value={newLock.roomId}
                onChange={(e) => setNewLock({ ...newLock, roomId: e.target.value })}
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <select 
                className="form-input"
                value={newLock.day}
                onChange={(e) => setNewLock({ ...newLock, day: e.target.value })}
                style={{ flex: 1 }}
              >
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
              </select>
              <input 
                type="number" 
                className="form-input" 
                placeholder="Slot (1-8)"
                min="1" max="8"
                value={newLock.slot}
                onChange={(e) => setNewLock({ ...newLock, slot: parseInt(e.target.value) || 1 })}
                style={{ width: '100px' }}
                required
              />
            </div>
            <button type="submit" className="btn btn-secondary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Lock Slot
            </button>
          </form>

          {lockedSlots.length > 0 && (
            <div className="item-list">
              {lockedSlots.map(lock => (
                <div key={lock.id} className="list-item" style={{ padding: '12px' }}>
                  <div className="list-item-content">
                    <span className="list-item-title" style={{ fontSize: '0.95rem' }}>{lock.roomId}</span>
                    <span className="list-item-details">{lock.day}, Slot {lock.slot}</span>
                  </div>
                  <button 
                    type="button" 
                    className="btn-icon" 
                    onClick={() => handleRemoveLock(lock.id)}
                    title="Unlock slot"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
      
      {/* Adding global styles for the spin animation if it's not present */}
      <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
