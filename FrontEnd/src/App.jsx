import { useState } from 'react';
import SectionForm from './components/SectionForm';
import RoomRegistry from './components/RoomRegistry';
import CourseMapping from './components/CourseMapping';
import RulesForm from './components/RulesForm';
import AdminDashboard from './components/AdminDashboard'; // NEW

function App() {
  const [sections, setSections] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [courses, setCourses] = useState([]);
  const [rules, setRules] = useState({
    workingDays: 'Monday - Friday',
    slotsPerDay: 8,
    lunchSlot: 4
  });

  const [showJSON, setShowJSON] = useState(false);

  // Generate the final JSON payload
  const generatePayload = () => {
    const payload = {
      sections,
      rooms,
      courses,
      rules
    };
    return JSON.stringify(payload, null, 2);
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }} className="animate-fade-in">
        <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>
          Intelligent <span className="gradient-text">Timetable Generator</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Configure sections, rooms, courses, and rules to perfectly schedule your multi-section academic environment.
        </p>
      </header>

      {/* Main Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        
        {/* Sections */}
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <SectionForm sections={sections} setSections={setSections} />
        </div>

        {/* Rooms */}
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <RoomRegistry rooms={rooms} setRooms={setRooms} />
        </div>

        {/* Courses */}
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <CourseMapping courses={courses} setCourses={setCourses} sections={sections} />
        </div>

        {/* Rules */}
        <div className="glass-card animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <RulesForm rules={rules} setRules={setRules} />
        </div>

      </div>

      {/* Admin Dashboard */}
      <AdminDashboard generatePayload={generatePayload} />

      {/* Footer / Generation Area */}
      <div className="animate-fade-in" style={{ animationDelay: '0.5s', marginTop: '40px', textAlign: 'center' }}>
        <button 
          className="btn btn-secondary" 
          style={{ fontSize: '1rem', padding: '12px 24px' }}
          onClick={() => setShowJSON(!showJSON)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          {showJSON ? 'Hide JSON Payload' : 'View Timetable Configuration JSON'}
        </button>

        {showJSON && (
          <div className="glass-card" style={{ marginTop: '24px', textAlign: 'left', animation: 'fadeIn 0.3s ease-out forwards' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }}>Model Payload</h3>
              <button 
                className="btn btn-secondary" 
                onClick={() => navigator.clipboard.writeText(generatePayload())}
                style={{ padding: '6px 12px', fontSize: '0.85rem' }}
              >
                Copy JSON
              </button>
            </div>
            <pre style={{ 
              background: 'var(--bg-input)', 
              padding: '16px', 
              borderRadius: '8px', 
              border: '1px solid var(--glass-border)',
              overflowX: 'auto',
              color: 'var(--accent-blue)',
              margin: 0
            }}>
              <code>{generatePayload()}</code>
            </pre>
          </div>
        )}
      </div>

    </div>
  );
}

export default App;
