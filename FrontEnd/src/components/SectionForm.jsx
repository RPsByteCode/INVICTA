import { useState } from 'react';

export default function SectionForm({ sections, setSections }) {
  const [sectionName, setSectionName] = useState('');
  const [studentCount, setStudentCount] = useState('');
  const [semester, setSemester] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!sectionName || !studentCount || !semester) return;

    const newSection = {
      id: Date.now().toString(),
      sectionName,
      studentCount: parseInt(studentCount, 10),
      semester: parseInt(semester, 10)
    };

    setSections([...sections, newSection]);
    setSectionName('');
    setStudentCount('');
    setSemester('');
  };

  const handleRemove = (id) => {
    setSections(sections.filter(s => s.id !== id));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        Sections & Groups
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
        Who are we scheduling for? Add target sections, student counts and semesters.
      </p>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Section Name</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., CS-A, IT-B" 
            value={sectionName}
            onChange={(e) => setSectionName(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Student Count</label>
            <input 
              type="number" 
              className="form-input" 
              placeholder="Total students" 
              value={studentCount}
              onChange={(e) => setStudentCount(e.target.value)}
              min="1"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Semester</label>
            <input 
              type="number" 
              className="form-input" 
              placeholder="e.g., 2, 4, 6" 
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              min="1"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-secondary" style={{ marginTop: '8px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Section
        </button>
      </form>

      {/* Sections List */}
      {sections.length > 0 && (
        <div className="item-list">
          {sections.map(section => (
            <div key={section.id} className="list-item">
              <div className="list-item-content">
                <span className="list-item-title">{section.sectionName}</span>
                <div className="list-item-details">
                  <span className="badge">{section.studentCount} Students</span>
                  <span className="badge">Sem {section.semester}</span>
                </div>
              </div>
              <button 
                className="btn-icon" 
                onClick={() => handleRemove(section.id)}
                title="Remove section"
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
