import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center h-full">
        <Link to="/" className="logo flex items-center gap-1">
          <BookOpen className="text-primary" size={28} />
          <span className="logo-text">Talent Verse</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="desktop-menu flex items-center gap-4">
          <Link to="/categories" className="nav-link">Skills</Link>
          <Link to="/tutors" className="nav-link">Find Tutor</Link>
          <Link to="/auth" className="btn btn-outline" style={{ marginLeft: '1rem' }}>Login</Link>
          <Link to="/auth" className="btn btn-primary">Get Started</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu animate-fade-in">
          <Link to="/categories" className="mobile-link" onClick={() => setIsOpen(false)}>Skills</Link>
          <Link to="/tutors" className="mobile-link" onClick={() => setIsOpen(false)}>Find Tutor</Link>
          <Link to="/auth" className="mobile-link" onClick={() => setIsOpen(false)}>Login</Link>
        </div>
      )}
    </nav>
  );
}
