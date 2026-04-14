import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Video, Book, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import './TutorProfilePage.css';

export default function TutorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchTutor = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/tutors/${id}`);
        if (!response.ok) throw new Error('Failed to fetch tutor details');
        const data = await response.json();
        setTutor(data);
      } catch (err) {
        setError('Could not load tutor details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTutor();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) return;
    
    setIsBooking(true);
    
    try {
      const userStr = localStorage.getItem('user');
      // If user isn't logged in, we simulate a guest booking or generic user id
      const userId = userStr ? JSON.parse(userStr).id : 1; 
      
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tutorId: tutor.id,
          userId: userId,
          date: `${bookingDate} ${bookingTime}`
        })
      });

      if (!response.ok) throw new Error('Booking failed');
      
      // Show success
      setBookingSuccess(true);
    } catch (err) {
      alert(err.message || 'Error occurred during booking');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return <div className="page-padding text-center"><div className="loader"></div> Loading profile...</div>;
  }

  if (error || !tutor) {
    return <div className="page-padding text-center text-red-600">{error || 'Tutor not found'}</div>;
  }

  return (
    <div className="tutor-profile-page animate-fade-in">
      {/* Hero Header Area */}
      <div className="profile-hero">
        <div className="container profile-hero-content">
          <button className="btn-back" onClick={() => navigate(-1)}>← Back to Tutors</button>
        </div>
      </div>

      <div className="container profile-main-grid">
        {/* Left Column: Tutor Details */}
        <div className="profile-details-card card">
          <div className="profile-header-info flex items-center gap-4">
            <div className="profile-avatar-large">
              {tutor.image ? (
                 <img src={tutor.image} alt={tutor.name} className="avatar-img-large" />
              ) : (
                <div className="avatar-placeholder-large">{tutor.name.charAt(0)}</div>
              )}
            </div>
            
            <div className="profile-title-block">
              <h1 className="profile-name">
                {tutor.name}
                {tutor.verified && <span className="badge badge-verified ml-2" style={{fontSize: '0.6em', verticalAlign: 'middle'}}>Verified</span>}
              </h1>
              <p className="profile-skill text-primary text-xl font-medium">{tutor.skill}</p>
              
              <div className="flex items-center gap-4 mt-2 text-gray-600">
                <div className="flex items-center gap-1">
                  <Star size={18} fill="#fbbf24" stroke="none" />
                  <span className="font-bold text-gray-800">{tutor.rating}</span>
                </div>
                <div className="flex items-center gap-1"><MapPin size={16}/> {tutor.location}</div>
                <div className="flex items-center gap-1"><Video size={16}/> {tutor.mode}</div>
                <div className="flex items-center gap-1"><Book size={16}/> {tutor.experience} EXP</div>
              </div>
            </div>
          </div>

          <div className="profile-about mt-8 pt-6 border-top">
            <h3 className="section-title">About Me</h3>
            <p className="text-gray-600 leading-relaxed">
              Hello! I'm {tutor.name}, and I have over {tutor.experience} of experience specializing in {tutor.skill}. 
              My teaching approach is highly interactive, focusing on practical learning that bridges the gap between theory and real-world application. 
              Whether you are a complete beginner or looking to advance your current skillset, I tailor my sessions completely to your goals.
            </p>

            <h3 className="section-title mt-6">What you'll learn</h3>
            <ul className="learning-list">
              <li>Master the absolute fundamentals of {tutor.skill}.</li>
              <li>Hands-on practical assignments tailored for rapid growth.</li>
              <li>Ongoing feedback and exclusive learning materials.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Booking Wizard */}
        <div className="profile-booking-sidebar">
          <div className="card booking-card">
            <div className="booking-price-header pb-4 border-bottom mb-4">
              <h2 className="price-display"><span className="text-primary text-4xl font-bold">${tutor.price}</span> <span className="text-gray-500 text-lg">/ session</span></h2>
              <p className="text-gray-500 text-sm mt-1">100% satisfaction guarantee. Cancel anytime.</p>
            </div>

            {bookingSuccess ? (
              <div className="booking-success text-center py-6 animate-fade-in">
                <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-600 mb-4">Your session for {tutor.skill} is locked in.</p>
                <button className="btn btn-outline w-full" onClick={() => setBookingSuccess(false)}>Book Another</button>
              </div>
            ) : (
              <form className="booking-form flex-col gap-4" onSubmit={handleBooking}>
                <div className="form-group mb-0">
                  <label className="form-label flex items-center gap-1"><Calendar size={14}/> Select Date</label>
                  <input 
                    type="date" 
                    className="form-input" 
                    required 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="form-group mb-0">
                  <label className="form-label flex items-center gap-1"><Clock size={14}/> Select Time</label>
                  <select 
                    className="form-input" 
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                  >
                    <option value="" disabled>Choose a time...</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="19:00">07:00 PM</option>
                  </select>
                </div>

                <div className="booking-summary mt-2 bg-slate-50 p-3 rounded-lg border">
                  <div className="flex justify-between text-sm mb-1 text-gray-600"><span>Session fee</span> <span>${tutor.price}</span></div>
                  <div className="flex justify-between text-sm mb-2 text-gray-600"><span>Platform fee</span> <span>$2.50</span></div>
                  <div className="flex justify-between font-bold pt-2 border-top text-gray-800">
                    <span>Total</span> <span>${tutor.price + 2.50}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-full mt-2" disabled={isBooking}>
                  {isBooking ? 'Processing...' : 'Confirm Booking'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
