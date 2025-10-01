import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function LessonDetail() {
    const { id } = useParams();
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                const res = await fetch(`/api/lessons/${id}`);
                if (res.status === 404) {
                    setError("Lesson not found.");
                    setLoading(false);
                    return;
                }
                if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
                const data = await res.json();

                // Parse contentJson for each block
                const parsedBlocks = data.contentBlocks.map(block => {
                    let contentObj = {};
                    try {
                        contentObj = JSON.parse(block.contentJson);
                    } catch (err) {
                        console.error("Failed to parse contentJson:", err);
                    }
                    return { ...block, content: contentObj };
                });

                setLesson({ ...data, contentBlocks: parsedBlocks });
            } catch (err) {
                console.error("Failed to fetch lesson:", err);
                setError("Failed to load lesson.");
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [id]);

    if (loading) return <p>Loading lesson...</p>;
    if (error) return <p style={{color: 'red'}}>{error} <Link to="/">Return to list</Link></p>;
    if (!lesson) return null;

    const renderContentBlock = (block) => {
        switch (block.type) {
            case 'TEXT':
                return (
                    <p key={block.blockOrder} style={{ lineHeight: '1.6', fontSize: '1.1em' }}>
                        {block.content.text}
                    </p>
                );
            case 'FILL_BLANK_EXERCISE':
                return (
                    <div key={block.blockOrder} style={exerciseStyle}>
                        <h4>Fill in the blanks</h4>
                        <p>RU: {block.content.sentenceWithBlanks}</p>
                        <p style={{color:'#888', fontStyle:'italic'}}>EN: {block.blockTranslation}</p>
                    </div>
                );
            case 'DROPDOWN_EXERCISE':
                return (
                    <div key={block.blockOrder} style={exerciseStyle}>
                        <h4>Select the correct option</h4>
                        <p>RU: {block.content.sentenceSegments.map(seg => 
                            Array.isArray(seg) ? '[...]' : seg
                        ).join('')}</p>
                        <p style={{color:'#888', fontStyle:'italic'}}>EN: {block.blockTranslation}</p>
                    </div>
                );
            default:
                return <p key={block.blockOrder}>Unknown block type: {block.type}</p>;
        }
    };

    return (
        <div style={{ padding:'20px', maxWidth:'900px', margin:'0 auto' }}>
            <Link to="/" style={{ display:'block', marginBottom:'20px', color:'#007bff' }}>&larr; Return to Lesson List</Link>
            <h1>{lesson.title}</h1>
            <p style={{color:'#6c757d', fontStyle:'italic'}}>{lesson.subtitle}</p>
            <hr />

            <div style={{ marginBottom:'30px', borderLeft:'3px solid #007bff', paddingLeft:'15px' }}>
                <h3>Explanation (RU)</h3>
                <p>{lesson.explanationText}</p>
                <h4 style={{color:'#28a745'}}>Translation (EN)</h4>
                <p>{lesson.explanationTranslation}</p>
            </div>

            <hr />

            <h2>Lesson Content</h2>
            <div>
                {lesson.contentBlocks
                    .sort((a,b) => a.blockOrder - b.blockOrder)
                    .map(renderContentBlock)
                }
            </div>
        </div>
    );
}

const exerciseStyle = {
    border: '1px solid #ffc107',
    backgroundColor: '#fffbe6',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px'
};

export default LessonDetail;
