import { Facebook, Twitter, Instagram, Mail, BookOpen } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid grid-cols-4 gap-4 footer-content">
        <div className="footer-col">
          <div className="logo flex items-center gap-1 mb-2">
            <BookOpen className="text-white" size={24} />
            <span className="logo-text-footer">Talent Verse</span>
          </div>
          <p className="footer-desc">
            All-in-One Learning & Skill Development Platform. Learn Anything, Anytime.
          </p>
          <div className="social-icons flex gap-1 mt-2">
            <a href="#" className="social-icon"><Facebook size={20} /></a>
            <a href="#" className="social-icon"><Twitter size={20} /></a>
            <a href="#" className="social-icon"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/categories">Skill Categories</a></li>
            <li><a href="/tutors">Find a Tutor</a></li>
            <li><a href="/#how-it-works">How It Works</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><a href="/categories">Music</a></li>
            <li><a href="/categories">Dance</a></li>
            <li><a href="/categories">Arts & Crafts</a></li>
            <li><a href="/categories">Sports</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <form className="contact-form-mini flex-col gap-1">
            <input type="email" placeholder="Your Email address" className="form-input" />
            <button type="button" className="btn btn-primary" style={{ padding: '0.5rem' }}>
              Subscribe
            </button>
          </form>
          <div className="contact-info mt-2 flex items-center gap-1">
            <Mail size={16} />
            <span>hello@talentverse.com</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Talent Verse. All rights reserved.</p>
      </div>
    </footer>
  );
}
