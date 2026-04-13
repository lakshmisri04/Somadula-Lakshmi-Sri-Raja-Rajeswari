import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Star, Users, MapPin, Video, BookOpen, Music, Palette } from 'lucide-react';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content text-left">
            <div className="badge hero-badge mb-2">✨ The #1 Learning Platform</div>
            <h1 className="hero-title">
              Learn Anything, <br />
              <span className="text-gradient">Anytime, Anywhere</span>
            </h1>
            <p className="hero-subtitle mt-2">
              Discover top-rated tutors for Music, Dance, Arts, Sports, and more. Master new skills with verified experts in online or offline modes.
            </p>
            <div className="hero-actions mt-4 flex gap-2">
              <Link to="/auth" className="btn btn-primary">Get Started</Link>
              <Link to="/tutors" className="btn btn-outline">Find a Tutor</Link>
            </div>
            <div className="search-bar mt-4 flex items-center">
              <Search className="search-icon" size={20} />
              <input type="text" placeholder="What do you want to learn? (e.g. Guitar, Singing)" className="search-input" />
              <button className="btn btn-primary search-btn">Search</button>
            </div>
          </div>
          <div className="hero-image-wrapper">
             {/* Using placeholder blocks simulating a UI dashboard/collage of learners */}
             <div className="hero-collage">
                <div className="collage-item box-1"><Music size={40} className="text-white" /></div>
                <div className="collage-item box-2"><palette size={40} className="text-white" /></div>
                <div className="collage-item box-3 flex-col justify-center items-center">
                  <span className="number">50k+</span>
                  <span className="label">Learners</span>
                </div>
                <div className="collage-item box-4"><Users size={40} className="text-white"/></div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section bg-light">
        <div className="container text-center">
          <h2 className="section-title">Why Choose Talent Verse?</h2>
          <p className="section-subtitle">We make learning engaging, flexible, and reliable.</p>
          
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="card feature-card">
              <div className="icon-wrapper"><Search size={28} className="text-primary"/></div>
              <h3>Smart Tutor Matching</h3>
              <p>AI-based recommendations to find your perfect tutor fit.</p>
            </div>
            <div className="card feature-card">
              <div className="icon-wrapper"><CheckCircle2 size={28} className="text-primary"/></div>
              <h3>Verified Tutors</h3>
              <p>All our instructors undergo background checks & skill verification.</p>
            </div>
            <div className="card feature-card">
              <div className="icon-wrapper"><Video size={28} className="text-primary"/></div>
              <h3>Flexible Modes</h3>
              <p>Choose between online video sessions or in-person local lessons.</p>
            </div>
            <div className="card feature-card">
              <div className="icon-wrapper"><Star size={28} className="text-primary"/></div>
              <h3>Quality Feedback</h3>
              <p>Continuous ratings and reviews ensure high-quality learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-it-works-section" id="how-it-works">
        <div className="container text-center">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Start your learning journey in 5 simple steps</p>
          
          <div className="steps-container flex wrap justify-center gap-4 mt-6">
            <div className="step-card">
              <div className="step-number">1</div>
              <h4>Create Profile</h4>
              <p>Sign up in seconds.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h4>Choose Skill</h4>
              <p>Pick what you want to learn.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h4>Find Tutor</h4>
              <p>Browse or use AI matching.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h4>Book Session</h4>
              <p>Schedule a convenient time.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card">
              <div className="step-number">5</div>
              <h4>Start Learning</h4>
              <p>Join the session and learn!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
