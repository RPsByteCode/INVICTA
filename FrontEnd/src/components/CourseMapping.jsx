import { useState } from 'react';

export default function CourseMapping({ courses, setCourses, sections }) {
  const [courseName, setCourseName] = useState('');
  const [facultyName, setFacultyName] = useState('');
  const [weeklyHours, setWeeklyHours] = useState('');
  const [isConsecutive, setIsConsecutive] = useState(false);
  const [selectedSections, setSelectedSections] = useState([]);

  const handleSectionToggle = (sectionName) => {
    if (selectedSections.includes(sectionName)) {
      setSelectedSections(selectedSections.filter(s => s !== sectionName));
    } else {
      setSelectedSections([...selectedSections, sectionName]);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!courseName || !facultyName || !weeklyHours || selectedSections.length === 0) return;

    const newCourse = {
      id: Date.now().toString(),
      courseName,
      facultyName,
      targetSections: selectedSections,
      weeklyHours: parseInt(weeklyHours, 10),
      isConsecutive
    };

    setCourses([...courses, newCourse]);
    setCourseName('');
    setFacultyName('');
    setWeeklyHours('');
    setIsConsecutive(false);
    setSelectedSections([]);
  };

  const handleRemove = (id) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  return (
    <div>
      <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        Course & Faculty Mapping
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
        What are the requirements for each subject? Map courses to faculty and sections.
      </p>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Course Name</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., Artificial Intelligence" 
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Faculty Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g., Dr. Smith" 
              value={facultyName}
              onChange={(e) => setFacultyName(e.target.value)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
            <label className="form-label">Weekly Hours</label>
            <input 
              type="number" 
              className="form-input" 
              placeholder="Hours/week" 
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(e.target.value)}
              min="1"
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Target Sections (Select multiple to combine)</label>
          <div style={{ 
            display: 'flex', flexWrap: 'wrap', gap: '8px', 
            background: 'var(--bg-input)', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)' 
          }}>
            {sections.length === 0 ? (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No sections added yet. Add sections first.</span>
            ) : (
              sections.map((section) => (
                <button
                  type="button"
                  key={section.id}
                  onClick={() => handleSectionToggle(section.sectionName)}
                  className={`btn ${selectedSections.includes(section.sectionName) ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '4px 12px', fontSize: '0.85rem' }}
                >
                  {section.sectionName}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '8px' }}>
          <label className="form-checkbox-label">
            <input 
              type="checkbox" 
              className="form-checkbox" 
              checked={isConsecutive}
              onChange={(e) => setIsConsecutive(e.target.checked)}
            />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Requires Consecutive Periods (e.g., Labs)</span>
          </label>
        </div>

        <button type="submit" className="btn btn-secondary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Course Mapping
        </button>
      </form>

      {/* Courses List */}
      {courses.length > 0 && (
        <div className="item-list">
          {courses.map(course => (
            <div key={course.id} className="list-item">
              <div className="list-item-content">
                <span className="list-item-title">{course.courseName} <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 400}}>by {course.facultyName}</span></span>
                <div className="list-item-details" style={{ flexWrap: 'wrap' }}>
                  <span className="badge">{course.weeklyHours} Hrs/wk</span>
                  {course.isConsecutive && <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)' }}>Consecutive</span>}
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    Sections: {course.targetSections.join(', ')}
                  </span>
                </div>
              </div>
              <button 
                className="btn-icon" 
                onClick={() => handleRemove(course.id)}
                title="Remove course mapping"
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
