import React, { useState } from 'react';
// Importing routing components
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
import logo from './logo.svg'; 
import './App.css'; 
import LessonCreateForm from './LessonCreateForm';
import LessonList from './LessonList'; 
import LessonDetail from './LessonDetail'; // <-- IMPORTING NEW COMPONENT

// New component to combine the list and form on the home page
function Home() {
    return (
        <>
            <LessonList />
            <LessonCreateForm />
        </>
    );
}

function App() {
    // ... (leaving state and checkConnection function as is)
    // NOTE: The 'connectionStatus' state and logic are assumed to be here.
    const [connectionStatus, setConnectionStatus] = useState('Checking...');

    return (
        // Wrapping the entire application in the Router
        <Router> 
            <div className="App">
                <header className="App-header">
                    <img src={logo} className="App-logo" alt="logo" />
                    <h1>Relato Project LMS</h1>

                    {/* Connection check button... */}
                    {/* ... (leaving the connection check block as is) */}
                    <p>Status: <strong>{connectionStatus}</strong></p>
                    <hr style={{width: '90%', margin: '20px 0'}} /> 
                </header>
                
                {/* Route definitions */}
                <Routes>
                    {/* Home page: list + form */}
                    <Route path="/" element={<Home />} /> 
                    
                    {/* Lesson detail page, with dynamic ID */}
                    <Route path="/lesson/:id" element={<LessonDetail />} /> 
                </Routes>
                
            </div>
        </Router>
    );
}

export default App;