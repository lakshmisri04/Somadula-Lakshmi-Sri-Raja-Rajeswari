import { Star, MapPin, Video, Book } from 'lucide-react';
import { Link } from 'react-router-dom';
import './TutorCard.css';

export default function TutorCard({ tutor }) {
  return (
    <div className="card tutor-card flex-col">
      <div className="tutor-header">
        <div className="tutor-avatar">
          {tutor.image ? (
            <img src={tutor.image} alt={tutor.name} className="avatar-img" />
          ) : (
            <div className="avatar-placeholder">{tutor.name.charAt(0)}</div>
          )}
        </div>
        <div className="tutor-badges">
          {tutor.verified && <span className="badge badge-verified">Verified</span>}
          <div className="tutor-rating flex items-center gap-1">
            <Star size={16} fill="#fbbf24" stroke="none" />
            <span>{tutor.rating}</span>
          </div>
        </div>
      </div>
      
      <div className="tutor-body mt-2">
        <h3 className="tutor-name">{tutor.name}</h3>
        <p className="tutor-skill text-primary">{tutor.skill}</p>
        
        <div className="tutor-details mt-2">
          <div className="detail-item flex items-center gap-1">
            <Book size={16} /> <span>{tutor.experience}</span>
          </div>
          <div className="detail-item flex items-center gap-1">
            <MapPin size={16} /> <span>{tutor.location}</span>
          </div>
          <div className="detail-item flex items-center gap-1">
            <Video size={16} /> <span>{tutor.mode}</span>
          </div>
        </div>
      </div>
      
      <div className="tutor-footer mt-2 pt-2 border-top">
        <div className="tutor-price">
          <span className="price-val">${tutor.price}</span>/hr
        </div>
        <Link to={`/tutors/${tutor.id}`} className="btn btn-primary btn-sm" style={{ textDecoration: 'none', textAlign: 'center' }}>
          View Profile
        </Link>
      </div>
    </div>
  );
}
