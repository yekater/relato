import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

function LessonList({ isAdmin = false }) {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState(''); 
    const [page, setPage] = useState(1); 
    const [meta, setMeta] = useState(null); 

    const fetchLessons = useCallback(async () => {
        setLoading(true);
        setError(null);
        
        let url = `/api/lessons?page=${page}&pageSize=10`; 
        if (search) {
            url += `&search=${encodeURIComponent(search)}`;
        }

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
            
            const data = await res.json();
            setLessons(data.data);    
            setMeta(data.meta);      
        } catch (err) {
            console.error('Error fetching lessons:', err);
            setError('Failed to load lessons');
        } finally {
            setLoading(false);
        }
    }, [page, search]); 

    useEffect(() => {
        fetchLessons();
    }, [fetchLessons]); 

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPage(1); // Reset to the first page on new search
    };

    const handleDelete = async (id) => {
        if (!window.confirm(`Are you sure you want to delete lesson ID: ${id}?`)) {
            return;
        }

        try {
            const response = await fetch(`/api/lessons/${id}`, {
                method: 'DELETE',
            });

            if (response.status === 204) { 
                alert(`Lesson ID ${id} deleted successfully!`);
                fetchLessons();
            } else if (response.status === 404) {
                 alert(`Lesson ID ${id} not found.`);
            } else {
                const errorText = await response.text();
                alert(`Failed to delete lesson ID ${id}. Status: ${response.status}. Details: ${errorText.substring(0, 100)}...`);
            }
        } catch (err) {
            alert(`Network error during deletion: ${err.message}`);
        }
    };

    if (loading) return <p>Loading lessons...</p>;
    if (error) return <p style={{color: 'red', fontWeight: 'bold'}}>{error}</p>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            
            <input 
                type="text"
                placeholder="Search by title or tags..."
                value={search}
                onChange={handleSearchChange}
                style={{ marginBottom: '20px', padding: '10px', width: '100%', boxSizing: 'border-box', border: '1px solid #ddd', borderRadius: '4px' }}
            />

            <h2>Available Lessons List ({meta ? meta.totalElements : lessons.length})</h2>
            <div style={{ display: 'grid', gap: '20px' }}>
                {lessons.length === 0 && <p>No lessons found matching "{search}".</p>}
                {lessons.map(lesson => (
                    <div key={lesson.id} style={cardContainerStyle}>
                        <Link
                            to={`/lesson/${lesson.id}`}
                            style={cardLinkStyle}
                        >
                            <h3 style={{ margin: '0 0 5px 0' }}>{lesson.title} (ID: {lesson.id})</h3>
                            <p style={{ margin: '0 0 10px 0' }}>{lesson.description}</p>
                            <p style={{fontSize: '0.9em', color: '#007bff'}}>
                                Tags: {(lesson.tags || []).join(', ')}
                            </p>
                        </Link>

                        {isAdmin && (
                            <div style={adminButtonsStyle}>
                                <Link 
                                    to={`/admin/edit/${lesson.id}`} 
                                    style={{ ...buttonStyle, backgroundColor: '#ffc107', color: '#333' }}
                                >
                                    Edit
                                </Link>
                                <button 
                                    onClick={() => handleDelete(lesson.id)}
                                    style={{ ...buttonStyle, backgroundColor: '#dc3545', marginLeft: '10px' }}
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {meta && meta.totalPages > 1 && (
                <div style={paginationStyle}>
                    <button 
                        onClick={() => setPage(page - 1)} 
                        disabled={page === 1}
                        style={pageButtonStyle}
                    >
                        &larr; Previous
                    </button>
                    <span style={{ margin: '0 15px', fontWeight: 'bold' }}>
                        Page {page} of {meta.totalPages}
                    </span>
                    <button 
                        onClick={() => setPage(page + 1)} 
                        disabled={page === meta.totalPages}
                        style={pageButtonStyle}
                    >
                        Next &rarr;
                    </button>
                </div>
            )}
        </div>
    );
}

// ... (Inline Styles are omitted here for brevity, assume they are present)
const cardContainerStyle = { border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'box-shadow 0.3s' };
const cardLinkStyle = { flexGrow: 1, textDecoration: 'none', color: 'inherit' };
const adminButtonsStyle = { flexShrink: 0 };
const buttonStyle = { padding: '8px 12px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', textDecoration: 'none' };
const paginationStyle = { marginTop: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center' };
const pageButtonStyle = { padding: '8px 15px', cursor: 'pointer', border: '1px solid #007bff', borderRadius: '4px', backgroundColor: '#fff', color: '#007bff', minWidth: '100px' };

export default LessonList;