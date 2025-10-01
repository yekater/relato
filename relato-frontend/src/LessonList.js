import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function LessonList() {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const res = await fetch('/api/lessons');
                if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
                const data = await res.json();
                console.log('Fetched lessons:', data.data);
                setLessons(data.data);  // Важно: data.data
            } catch (err) {
                console.error('Error fetching lessons:', err);
                setError('Failed to load lessons');
            } finally {
                setLoading(false);
            }
        };
        fetchLessons();
    }, []);

    if (loading) return <p>Loading lessons...</p>;
    if (error) return <p style={{color: 'red'}}>{error}</p>;
    if (lessons.length === 0) return <p>No lessons available.</p>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Available Lessons List ({lessons.length})</h2>
            <div style={{ display: 'grid', gap: '20px' }}>
                {lessons.map(lesson => (
                    <Link 
                        key={lesson.id} 
                        to={`/lesson/${lesson.id}`} 
                        style={cardLinkStyle}
                    >
                        <h3>{lesson.title}</h3>
                        <p>{lesson.description}</p>
                        <p style={{fontSize: '0.9em', color: '#007bff'}}>
                            Tags: {lesson.tags.join(', ')}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

const cardLinkStyle = {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textDecoration: 'none',
    color: 'inherit'
};

export default LessonList;
