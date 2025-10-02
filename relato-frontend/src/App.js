import './App.css';
import LessonList from './LessonList';
import LessonCreateForm, { LessonEditWrapper } from './LessonCreateForm'; 
import LessonDetail from './LessonDetail'; 
import HealthCheckButton from './HealthCheckButton'; 
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
            <h1>Relato LMS</h1>
          </Link>
          <nav style={{ margin: '10px 0' }}>
            <Link to="/" style={{ color: 'white', margin: '0 15px' }}>Lessons</Link>
            <Link to="/admin" style={{ color: 'white', margin: '0 15px' }}>Admin</Link>
          </nav>
        </header>

        <Routes>
          {/* 1. ADMIN DASHBOARD - Create Mode */}
          <Route path="/admin" element={
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
              <h2>Admin Dashboard (Create)</h2>
              <HealthCheckButton />
              <LessonCreateForm /> 
              <hr style={{margin: '30px 0'}} />
              <LessonList isAdmin={true} /> 
            </div>
          } />
            
          {/* 2. ADMIN DASHBOARD - Edit Mode */}
          <Route path="/admin/edit/:id" element={
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                <h2>Admin Dashboard (Edit)</h2>
                <LessonEditWrapper /> 
                <hr style={{margin: '30px 0'}} />
                <LessonList isAdmin={true} />
            </div>
          } />

          {/* 3. PUBLIC LESSON LIST */}
          <Route path="/" element={
            <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
              <h2>All Lessons</h2>
              <LessonList isAdmin={false} /> 
            </div>
          } />

          {/* 4. LESSON DETAIL PAGE */}
          <Route path="/lesson/:id" element={<LessonDetail />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;