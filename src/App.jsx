import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('notes-app-data'));
    if (savedData) {
      setNotes(savedData);
    }
    // focus check
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (notes.length > 0) {
    localStorage.setItem('notes-app-data', JSON.stringify(notes));
    }
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    
    const newNote = { id: Date.now(), content: text };
    setNotes([...notes, newNote]);
    setText('');
    inputRef.current.focus();
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="app-container">
      <h1>My Notes</h1>
      
      <form className="input-section" onSubmit={addNote}>
        <input 
          ref={inputRef}
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Write a note..."
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      <div className="notes-list">
        {notes.length === 0 ? <p>No notes yet!</p> : notes.map(note => (
          <div key={note.id} className="note-card">
            <span>{note.content}</span>
            <button onClick={() => deleteNote(note.id)} className="delete-btn">×</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;