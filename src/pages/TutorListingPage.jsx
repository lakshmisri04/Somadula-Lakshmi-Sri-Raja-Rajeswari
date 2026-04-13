import { useState, useEffect } from 'react';
import TutorCard from '../components/TutorCard';
import { Search, Filter, Loader2 } from 'lucide-react';
import './TutorListingPage.css';

export default function TutorListingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tutors from the backend API
  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/tutors`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch tutors');
        return res.json();
      })
      .then(data => {
        setTutors(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching tutors:", err);
        setError("Could not load tutors from the server. Using offline data.");
        setLoading(false);
        // Fallback data if server is offline
        setTutors([
          { id: 1, name: 'Sarah Jenkins', skill: 'Guitar', rating: 4.9, experience: '10 yrs', location: 'New York, USA', mode: 'Online', price: 45, verified: true, image: '' }
        ]);
      });
  }, []);
  
  return (
    <div className="container page-padding animate-fade-in tutor-listing-layout">
      {/* Sidebar filter */}
      <aside className="filter-sidebar card">
        <div className="flex items-center gap-1 mb-4">
          <Filter size={20} />
          <h3 style={{ margin: 0 }}>Filters</h3>
        </div>
        
        <div className="filter-group">
          <h4 className="filter-title">Category</h4>
          <label className="filter-label"><input type="checkbox" /> Music</label>
          <label className="filter-label"><input type="checkbox" /> Dance</label>
          <label className="filter-label"><input type="checkbox" /> Art</label>
          <label className="filter-label"><input type="checkbox" /> Sports</label>
        </div>

        <div className="filter-group">
          <h4 className="filter-title">Learning Mode</h4>
          <label className="filter-label"><input type="checkbox" /> Online</label>
          <label className="filter-label"><input type="checkbox" /> Offline</label>
        </div>
        
        <div className="filter-group">
          <h4 className="filter-title">Price Range</h4>
          <input type="range" min="10" max="100" className="w-full" />
          <div className="flex justify-between text-sm mt-1">
            <span>$10</span>
            <span>$100+</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="tutor-main">
        <div className="tutor-header-actions mb-4 flex justify-between items-center wrap gap-2">
          <div className="search-box card flex items-center p-0">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search tutors by name or subject..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="sort-box">
             <select className="form-input" style={{ width: 'auto' }}>
               <option>Best Match</option>
               <option>Rating: High to Low</option>
               <option>Price: Low to High</option>
               <option>Price: High to Low</option>
             </select>
          </div>
        </div>
        
        {error && <div className="p-4 mb-4 text-sm text-red-800 rounded-lg" style={{backgroundColor: '#fee2e2'}}>{error}</div>}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {tutors
              .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.skill.toLowerCase().includes(searchTerm.toLowerCase()))
              .map(tutor => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
