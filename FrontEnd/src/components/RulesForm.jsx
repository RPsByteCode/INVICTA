export default function RulesForm({ rules, setRules }) {
  
  const handleChange = (field, value) => {
    setRules(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        Institutional Rules
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
        Set global scheduling parameters for your institution.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Working Days</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., Monday - Friday" 
            value={rules.workingDays}
            onChange={(e) => handleChange('workingDays', e.target.value)}
          />
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Slots per Day</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g., 8" 
            value={rules.slotsPerDay}
            onChange={(e) => handleChange('slotsPerDay', parseInt(e.target.value, 10) || '')}
            min="1"
          />
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Lunch Slot (Period Number)</label>
          <input 
            type="number" 
            className="form-input" 
            placeholder="e.g., 4" 
            value={rules.lunchSlot}
            onChange={(e) => handleChange('lunchSlot', parseInt(e.target.value, 10) || '')}
            min="1"
          />
        </div>
      </div>
      
      <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          Important Constraint
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          The Lunch Slot overrides all scheduling and applies globally across all sections and faculty members.
        </p>
      </div>

    </div>
  );
}
