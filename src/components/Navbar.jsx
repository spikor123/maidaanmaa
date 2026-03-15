import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo-container">
          {/* We'll use a text placeholder since we don't have the user's logo file path exactly, but we'll reserve the spot */}
           <div className="logo-mark">
             <div className="yin-yang-placeholder"></div>
           </div>
           <span className="logo-text"><strong>MAIDAAN</strong> MMA</span>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#schedule">Schedule</a></li>
          <li><a href="#coaches">Instructors</a></li>
        </ul>
        <div className="nav-actions">
          <a href="#join" className="btn-small">Free Trial</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
