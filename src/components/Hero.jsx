import './Hero.css';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
         {/* the generated hero image */}
         <div className="img-overlay"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="animate-fade-in delay-1">
          MASTER THE <br/>
          <span className="text-accent">ART OF WAR</span>
        </h1>
        <p className="hero-subtitle animate-fade-in delay-2">
          MMA, Boxing, Muay-Thai, Wrestling, BJJ, and S&C.
          Experience Pune's Ultimate Mixed Martial Arts Academy.
        </p>
        <div className="hero-actions animate-fade-in delay-3">
          <a href="#trial" className="btn btn-primary">
            Start Your Free Week <ArrowRight className="icon-right" size={20} />
          </a>
          <a href="#schedule" className="btn btn-secondary">
            View Schedule
          </a>
        </div>

        <div className="hero-stats animate-fade-in delay-3">
          <div className="stat">
            <strong>PUNE</strong>
            <span>NIBM Road</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>6 Disciplines</strong>
            <span>World Class Coaches</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>All Levels</strong>
            <span>Beginners to Pro</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
