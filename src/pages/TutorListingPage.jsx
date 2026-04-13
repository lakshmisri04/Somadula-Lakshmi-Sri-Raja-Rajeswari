import { useState } from 'react';
import TutorCard from '../components/TutorCard';
import { Search, Filter } from 'lucide-react';
import './TutorListingPage.css';

const tutorsData = [
  { id: 1, name: 'Sarah Jenkins', skill: 'Guitar', rating: 4.9, experience: '10 yrs', location: 'New York, USA', mode: 'Online', price: 45, verified: true, image: '' },
  { id: 2, name: 'Michael Chen', skill: 'Piano', rating: 4.8, experience: '8 yrs', location: 'San Francisco', mode: 'Online/Offline', price: 50, verified: true, image: '' },
  { id: 3, name: 'Elena Rodriguez', skill: 'Salsa Dance', rating: 5.0, experience: '12 yrs', location: 'Miami, USA', mode: 'Offline', price: 40, verified: true, image: '' },
  { id: 4, name: 'David Smith', skill: 'Vocal Training', rating: 4.7, experience: '5 yrs', location: 'London, UK', mode: 'Online', price: 35, verified: false, image: '' },
  { id: 5, name: 'Aisha Khan', skill: 'Painting', rating: 4.9, experience: '15 yrs', location: 'Toronto, CAN', mode: 'Online', price: 30, verified: true, image: '' },
  { id: 6, name: 'James Wilson', skill: 'Tennis', rating: 4.6, experience: '7 yrs', location: 'Sydney, AUS', mode: 'Offline', price: 60, verified: true, image: '' },
];

export default function TutorListingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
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
        
        <div className="grid grid-cols-3 gap-4">
          {tutorsData
            .filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.skill.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(tutor => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      </main>
    </div>
  );
}
