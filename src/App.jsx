import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SkillCategoriesPage from './pages/SkillCategoriesPage';
import TutorListingPage from './pages/TutorListingPage';
import AuthPage from './pages/AuthPage';
import TutorProfilePage from './pages/TutorProfilePage';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 140px)' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<SkillCategoriesPage />} />
            <Route path="/tutors" element={<TutorListingPage />} />
            <Route path="/tutors/:id" element={<TutorProfilePage />} />
            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
