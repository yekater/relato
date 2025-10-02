import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const initialFormState = {
    id: '', 
    title: '',
    subtitle: '',
    description: '',
    mainPreposition: '',
    tags: '', 
    explanationText: '',
    explanationTranslation: '',
    contentBlocksJson: '' 
};

function LessonCreateForm({ lessonId }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(initialFormState);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    // Load data for editing
    useEffect(() => {
        if (lessonId) {
            setIsEditMode(true);
            setLoading(true);
            fetch(`/api/lessons/${lessonId}`)
                .then(res => {
                    if (!res.ok) throw new Error(`Failed to fetch lesson ${lessonId}. Status: ${res.status}`);
                    return res.json();
                })
                .then(data => {
                    setFormData({
                        id: data.id || '',
                        title: data.title || '',
                        description: data.description || '',
                        mainPreposition: data.mainPreposition || '',
                        tags: (data.tags || []).join(', '),
                        subtitle: data.subtitle || '',
                        explanationText: data.explanationText || '',
                        explanationTranslation: data.explanationTranslation || '',
                        // Pretty-print JSON for editing
                        contentBlocksJson: JSON.stringify(data.contentBlocks, null, 2) 
                    });
                    setMessage(`Editing Lesson ID: ${lessonId}`);
                })
                .catch(error => {
                    setMessage(`❌ Error loading lesson data: ${error.message}`);
                    setFormData(initialFormState);
                })
                .finally(() => setLoading(false));
        } else {
            setIsEditMode(false);
            setFormData(initialFormState);
        }
    }, [lessonId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        // 1. Prepare Payload
        const payload = {
            id: isEditMode ? formData.id : undefined, 
            title: formData.title,
            subtitle: formData.subtitle,
            description: formData.description,
            mainPreposition: formData.mainPreposition.trim(),
            explanationText: formData.explanationText,
            explanationTranslation: formData.explanationTranslation,
            
            tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
            contentBlocks: []
        };

        // 2. Parse Content Blocks JSON
        try {
            if (formData.contentBlocksJson) {
                payload.contentBlocks = JSON.parse(formData.contentBlocksJson);
            }
        } catch (error) {
            setLoading(false);
            setMessage(`❌ JSON Parsing Error for content blocks: ${error.message}`);
            return;
        }

        // 3. Send POST or PUT Request
        const method = isEditMode ? 'PUT' : 'POST';
        const url = isEditMode ? `/api/lessons/${lessonId}` : '/api/lessons';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (response.status === 201 || response.ok) { 
                const lesson = await response.json();
                const action = isEditMode ? 'updated' : 'created';
                setMessage(`✅ Lesson ${action} successfully! ID: ${lesson.id}`);
                
                if (!isEditMode) {
                    setFormData(initialFormState); 
                }
                
                // Redirect to the detail page
                navigate(`/lesson/${lesson.id}`);
            } else {
                const errorText = await response.text();
                setMessage(`❌ Lesson ${method} failed. Status: ${response.status}. Response: ${errorText.substring(0, 200)}...`);
            }
        } catch (error) {
            setMessage(`❌ Network Error while submitting data: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={formContainerStyle}>
            <h2>{isEditMode ? `Edit Lesson ID: ${lessonId}` : 'Create New Lesson'}</h2>
            <p style={messageStyle(message)}>{message}</p>
            <form onSubmit={handleSubmit}>
                <InputField name="title" label="Title (Required)" value={formData.title} onChange={handleChange} required />
                <InputField name="subtitle" label="Subtitle" value={formData.subtitle} onChange={handleChange} />
                <TextAreaField name="description" label="Short Description" value={formData.description} onChange={handleChange} />
                <InputField name="mainPreposition" label="Main Preposition/Rule Keywords" value={formData.mainPreposition} onChange={handleChange} />
                <InputField name="tags" label="Tags (comma-separated, e.g., grammar, a2)" value={formData.tags} onChange={handleChange} />
                <TextAreaField name="explanationText" label="Full Explanation Text (Russian)" value={formData.explanationText} onChange={handleChange} />
                <TextAreaField name="explanationTranslation" label="Full Explanation Translation (English)" value={formData.explanationTranslation} onChange={handleChange} />

                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Content Blocks (JSON Array - Required)</label>
                    <textarea
                        name="contentBlocksJson"
                        value={formData.contentBlocksJson}
                        onChange={handleChange}
                        rows="20"
                        style={{ ...inputStyle, fontFamily: 'monospace' }}
                        required
                    />
                    <small style={hintStyle}>Paste the full JSON array of blocks here.</small>
                </div>

                <button type="submit" disabled={loading || !formData.title || !formData.contentBlocksJson} style={buttonSubmitStyle}>
                    {loading ? 'Saving...' : (isEditMode ? 'UPDATE LESSON (PUT)' : 'SAVE NEW LESSON (POST)')}
                </button>
            </form>
        </div>
    );
}

// Wrapper to get ID from URL params for routing
function LessonEditWrapper() {
    const { id } = useParams();
    return <LessonCreateForm lessonId={parseInt(id)} />;
}

// ... (Reusable components and styles are omitted here for brevity, assume they are present)
const formContainerStyle = { padding: '20px', maxWidth: '800px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' };
const inputGroupStyle = { marginBottom: '15px' };
const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold' };
const inputStyle = { width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ddd', borderRadius: '4px' };
const hintStyle = { fontSize: '0.8em', color: '#666', marginTop: '5px' };
const buttonSubmitStyle = { width: '100%', padding: '15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1.1em', cursor: 'pointer', marginTop: '20px' };
const messageStyle = (msg) => ({
    padding: '10px', marginBottom: '15px', borderRadius: '4px',
    border: msg.startsWith('✅') ? '1px solid green' : (msg.startsWith('❌') ? '1px solid red' : 'none'),
    color: msg.startsWith('✅') ? 'green' : (msg.startsWith('❌') ? 'red' : 'inherit'),
    backgroundColor: msg.startsWith('✅') ? '#e6ffe6' : (msg.startsWith('❌') ? '#ffe6e6' : 'transparent')
});
const InputField = ({ label, name, value, onChange, required = false }) => (<div style={inputGroupStyle}><label style={labelStyle}>{label}</label><input type="text" name={name} value={value} onChange={onChange} style={inputStyle} required={required} /></div>);
const TextAreaField = ({ label, name, value, onChange, required = false }) => (<div style={inputGroupStyle}><label style={labelStyle}>{label}</label><textarea name={name} value={value} onChange={onChange} rows="4" style={inputStyle} required={required} /></div>);

export { LessonEditWrapper };
export default LessonCreateForm;