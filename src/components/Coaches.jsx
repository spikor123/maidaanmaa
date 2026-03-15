import './Coaches.css';

const COACHES = [
  {
    name: 'Coach Pratik',
    title: 'Lead Striking Instructor',
    specialty: 'Muay Thai & Boxing'
  },
  {
    name: 'Coach Rohan',
    title: 'Head BJJ & MMA Coach',
    specialty: 'Brazilian Jiu-Jitsu'
  },
  {
    name: 'Lead Instructor',
    title: 'Wrestling & S&C Expert',
    specialty: 'Wrestling & Conditioning'
  }
];

const Coaches = () => {
  return (
    <section id="coaches" className="section coaches-section">
      <h2 className="section-title">Meet Our <span>Coaches</span></h2>
      <div className="coaches-grid">
        {COACHES.map((coach, index) => (
          <div className="coach-card animate-fade-in" style={{ animationDelay: `${0.2 * (index + 1)}s` }} key={index}>

            <div className="coach-info">
              <h3 className="coach-name">{coach.name}</h3>
              <p className="coach-title">{coach.title}</p>
              <div className="coach-specialty-tag">{coach.specialty}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Coaches;
