import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LessonBlockRenderer from './LessonBlockRenderer'; // Мы создадим его позже

function LessonDetail() {
    const { id } = useParams();
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isRuleVisible, setIsRuleVisible] = useState(true); // НОВЫЙ СТЕЙТ ДЛЯ ПРАВИЛА

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                // ПРОВЕРКА: используйте ваш URL!
                const response = await fetch(`http://localhost:8080/api/lessons/${id}`); 
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setLesson(data);
                setError(null);
            } catch (e) {
                console.error("Fetch error: ", e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [id]);

    if (loading) return <div style={{textAlign: 'center', marginTop: '50px'}}>Загрузка урока...</div>;
    if (error) return <div style={{textAlign: 'center', color: 'red', marginTop: '50px'}}>Ошибка при загрузке: {error}</div>;
    if (!lesson) return <div style={{textAlign: 'center', marginTop: '50px'}}>Урок не найден.</div>;

    // --- СТИЛИ ДЛЯ МАКЕТА ---
    const columnContainerStyle = {
        display: 'flex',
        flexWrap: 'wrap', // Для адаптивности
        gap: '20px',
        marginTop: '20px'
    };
    
    // Правило всегда слева, занимает 100% на мобильных, 30% на десктопе
    const ruleColumnStyle = {
        flex: '1 1 30%', 
        padding: '15px',
        border: '1px solid #ddd',
        borderRadius: '5px',
        background: '#f9f9f9',
        order: isRuleVisible ? 1 : 2 // Если правило скрыто, оно становится невидимым
    };

    // Контент всегда справа, занимает 100% на мобильных, 65% на десктопе
    const contentColumnStyle = {
        flex: '1 1 65%', 
        order: 2 
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2>{lesson.title}</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>{lesson.subtitle}</p>
            
            <div style={columnContainerStyle}>
                
                {/* КОЛОНКА ПРАВИЛА (Скрываемая) */}
                <div style={ruleColumnStyle}>
                    <button 
                        onClick={() => setIsRuleVisible(!isRuleVisible)}
                        style={{ background: '#007bff', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginBottom: '10px' }}
                    >
                        {isRuleVisible ? 'Скрыть правило 👆' : 'Показать правило 👇'}
                    </button>
                    
                    {isRuleVisible && (
                        <div style={{marginTop: '10px'}}>
                            <h3>Правило:</h3>
                            <p>{lesson.explanationText}</p>
                            <p style={{fontStyle: 'italic', color: '#888'}}>({lesson.explanationTranslation})</p>
                        </div>
                    )}
                </div>

                {/* КОЛОНКА КОНТЕНТА И ЗАДАНИЙ */}
                <div style={contentColumnStyle}>
                    {/* Здесь мы будем рендерить контентБлоки 
                        Каждый блок будет рендериться LessonBlockRenderer'ом, который мы создадим.
                    */}
                    {lesson.contentBlocks.map(block => (
                        <LessonBlockRenderer key={block.blockOrder} block={block} />
                    ))}
                </div>
            </div>
            
        </div>
    );
}

export default LessonDetail;