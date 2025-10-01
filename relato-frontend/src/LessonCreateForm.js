import React, { useState } from 'react';

// Initial empty form state
const initialFormState = {
    title: '',
    description: '',
    mainPreposition: '',
    tags: '', 
    subtitle: '',
    explanationText: '',
    explanationTranslation: '',
    contentBlocksJson: '' // Field for the JSON string of content blocks
};

function LessonCreateForm() {
    const [formData, setFormData] = useState(initialFormState);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Handles input changes for all text fields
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
            title: formData.title,
            description: formData.description,
            mainPreposition: formData.mainPreposition.trim(),
            subtitle: formData.subtitle,
            explanationText: formData.explanationText,
            explanationTranslation: formData.explanationTranslation,
            
            // Convert comma-separated string of tags into an array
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

        // 3. Send POST Request
        try {
            const response = await fetch('/api/lessons', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.status === 201) {
                const lesson = await response.json();
                setMessage(`✅ Lesson created successfully! ID: ${lesson.id}`);
                setFormData(initialFormState); // Clear form on success
            } else {
                const errorText = await response.text();
                setMessage(`❌ Lesson creation failed. Status: ${response.status}. Response: ${errorText.substring(0, 200)}...`);
            }
        } catch (error) {
            setMessage(`❌ Network Error while submitting data: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Create New Lesson</h2>
            {message && <div style={{ color: message.startsWith('✅') ? 'green' : 'red', marginBottom: '15px' }}>{message}</div>}

            <form onSubmit={handleSubmit}>
                {/* METADATA */}
                <fieldset>
                    <legend>Core Data</legend>
                    <label>Lesson Title (RU):
                        <input type="text" name="title" value={formData.title} onChange={handleChange} required />
                    </label>
                    <label>Description:
                        <textarea name="description" value={formData.description} onChange={handleChange} />
                    </label>
                    <label>Main Preposition (e.g., "из"):
                        <input type="text" name="mainPreposition" value={formData.mainPreposition} onChange={handleChange} />
                    </label>
                    <label>Tags (comma separated, e.g., A2, grammar):
                        <input type="text" name="tags" value={formData.tags} onChange={handleChange} />
                    </label>
                    <label>Title Translation (Subtitle):
                        <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange} />
                    </label>
                </fieldset>

                {/* EXPLANATION TEXTS */}
                <fieldset>
                    <legend>Explanation Text</legend>
                    <label>Explanation Text (Russian):
                        <textarea name="explanationText" value={formData.explanationText} onChange={handleChange} rows="5" required />
                    </label>
                    <label>Explanation Translation (English):
                        <textarea name="explanationTranslation" value={formData.explanationTranslation} onChange={handleChange} rows="5" />
                    </label>
                </fieldset>
                
                {/* CONTENT BLOCKS (JSON) */}
                <fieldset>
                    <legend>Content Blocks (JSON Array)</legend>
                    <p style={{fontSize: '0.8em', color: '#666'}}>
                        Paste the JSON array for the `contentBlocks` field here. Ensure it's valid JSON format.
                        <br /><br />Example (array):
                        <pre style={{background: '#f8f9fa', padding: '10px', borderRadius: '4px', overflowX: 'auto'}}>
{`[
  {
    "blockOrder": 1,
    "type": "TEXT",
    "blockTranslation": "Rule: Genitive Case in Russian",
    "contentJson": {
      "text": "The genitive case (родительный падеж) is used to show possession, absence, or quantity."
    }
  },
  {
    "blockOrder": 2,
    "type": "FILL_BLANK_EXERCISE",
    "blockTranslation": "Fill in the blanks",
    "contentJson": {
      "sentence": "У меня нет ___ (книга).",
      "answer": "книги"
    }
  }
]`}
                        </pre>
                    </p>
                    <textarea 
                        name="contentBlocksJson" 
                        value={formData.contentBlocksJson} 
                        onChange={handleChange} 
                        rows="15" 
                        style={{ fontFamily: 'monospace', width: '98%' }} 
                        required 
                    />
                </fieldset>

                <button type="submit" disabled={loading}>
                    {loading ? 'Saving...' : 'SAVE LESSON'}
                </button>
            </form>

            <style jsx="true">{`
                label {
                    display: block;
                    margin-bottom: 10px;
                    font-weight: bold;
                    color: #333;
                }
                input[type="text"], textarea {
                    width: 100%;
                    padding: 8px;
                    margin-top: 5px;
                    box-sizing: border-box;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                }
                fieldset {
                    margin-bottom: 20px;
                    border: 1px solid #ddd;
                    padding: 15px;
                    border-radius: 6px;
                }
                legend {
                    font-size: 1.1em;
                    font-weight: bold;
                    color: #007bff;
                    padding: 0 10px;
                }
                button {
                    padding: 10px 20px;
                    background-color: #28a745;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 1em;
                }
                button:disabled {
                    background-color: #6c757d;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
}

export default LessonCreateForm;
