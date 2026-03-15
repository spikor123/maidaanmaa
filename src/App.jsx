import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Schedule from './components/Schedule';
import LeadForm from './components/LeadForm';
import Coaches from './components/Coaches';
import './index.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Schedule />
        <Coaches />
        <LeadForm />
      </main>
      
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0a0a0b', borderTop: '1px solid rgba(255, 255, 255, 0.05)', color: '#666' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ fontFamily: 'Inter Tight', letterSpacing: '0.1em', fontWeight: 700, color: '#fff' }}>MAIDAAN MMA</p>
          <p>NIBM Road, Undri Marg, Kondhwa, Pune, Maharashtra 411060</p>
          <p>© {new Date().getFullYear()} Maidaan MMA. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
