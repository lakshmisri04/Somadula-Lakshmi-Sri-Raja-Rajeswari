import { Music, Activity, Mic, Palette, Dribbble, Trophy, Monitor, Camera } from 'lucide-react';
import './SkillCategoriesPage.css';

const categories = [
  { id: 1, name: 'Music Instruments', icon: <Music size={32} />, color: '#3b82f6', tutors: 120 },
  { id: 2, name: 'Dance Forms', icon: <Activity size={32} />, color: '#ec4899', tutors: 85 },
  { id: 3, name: 'Singing & Vocals', icon: <Mic size={32} />, color: '#8b5cf6', tutors: 64 },
  { id: 4, name: 'Arts & Crafts', icon: <Palette size={32} />, color: '#f59e0b', tutors: 112 },
  { id: 5, name: 'Indoor Sports', icon: <Trophy size={32} />, color: '#10b981', tutors: 45 },
  { id: 6, name: 'Outdoor Sports', icon: <Dribbble size={32} />, color: '#f97316', tutors: 78 },
  { id: 7, name: 'Tech & Coding', icon: <Monitor size={32} />, color: '#06b6d4', tutors: 200 },
  { id: 8, name: 'Photography', icon: <Camera size={32} />, color: '#64748b', tutors: 30 },
];

export default function SkillCategoriesPage() {
  return (
    <div className="container page-padding animate-fade-in">
      <div className="text-center mb-6">
        <h1 className="page-title">Explore Skill Categories</h1>
        <p className="page-subtitle">Find the perfect category to start your learning journey.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 category-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="card category-card flex-col items-center text-center">
            <div className="cat-icon-wrapper" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
              {cat.icon}
            </div>
            <h3 className="cat-name">{cat.name}</h3>
            <span className="cat-count">{cat.tutors} Tutors Available</span>
          </div>
        ))}
      </div>
    </div>
  );
}
