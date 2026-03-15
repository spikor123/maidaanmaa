import { useState } from 'react';
import './Schedule.css';

const MOCK_SCHEDULE = {
  Monday: [
    { time: '07:00 AM', name: 'BJJ (Gi)', instructor: 'Head Coach', level: 'All Levels' },
    { time: '05:00 PM', name: 'S&C', instructor: 'Coach Pratik', level: 'All Levels' },
    { time: '07:00 PM', name: 'MMA Striking', instructor: 'Head Coach', level: 'Advanced' }
  ],
  Tuesday: [
    { time: '07:00 AM', name: 'Wrestling', instructor: 'Coach Rohan', level: 'All Levels' },
    { time: '05:00 PM', name: 'Kids MMA', instructor: 'Coach Rahul', level: 'Kids' },
    { time: '07:30 PM', name: 'Muay Thai', instructor: 'Head Coach', level: 'All Levels' }
  ],
  Wednesday: [
    { time: '07:00 AM', name: 'BJJ (No-Gi)', instructor: 'Head Coach', level: 'All Levels' },
    { time: '06:00 PM', name: 'MMA Sparring', instructor: 'Head Coach', level: 'Pro Team' }
  ],
  Thursday: [
    { time: '07:00 AM', name: 'Boxing', instructor: 'Coach Pratik', level: 'All Levels' },
    { time: '05:00 PM', name: 'Kids BJJ', instructor: 'Coach Rahul', level: 'Kids' },
    { time: '07:30 PM', name: 'S&C', instructor: 'Coach Rohan', level: 'All Levels' }
  ],
  Friday: [
    { time: '07:00 AM', name: 'Muay Thai', instructor: 'Head Coach', level: 'All Levels' },
    { time: '06:00 PM', name: 'Open Mat / Sparring', instructor: 'Staff', level: 'All Levels' }
  ]
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const Schedule = () => {
  const [activeDay, setActiveDay] = useState('Monday');

  return (
    <section id="schedule" className="section schedule-section">
      <h2 className="section-title">Class <span>Schedule</span></h2>
      
      <div className="schedule-container">
        <div className="day-selector">
          {DAYS.map((day) => (
            <button 
              key={day}
              className={`day-btn ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              {day.substring(0, 3)}
            </button>
          ))}
        </div>

        <div className="class-list animate-fade-in delay-1" key={activeDay}>
          {MOCK_SCHEDULE[activeDay].map((cls, idx) => (
            <div className="class-card" key={idx}>
              <div className="time-col">
                <span className="time">{cls.time}</span>
              </div>
              <div className="info-col">
                <h3 className="class-name">{cls.name}</h3>
                <span className="instructor">Coach: {cls.instructor}</span>
              </div>
              <div className="level-col">
                <span className={`level-badge ${cls.level.toLowerCase().replace(' ', '-')}`}>
                  {cls.level}
                </span>
              </div>
              <div className="action-col">
                <button className="book-btn">Book Class</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
