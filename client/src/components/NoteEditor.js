import React, { useState, useEffect } from 'react';
import '../styles/NoteEditor.css';
import { FiTrash2, FiSave, FiPin } from 'react-icons/fi';

function NoteEditor({ note, onSave, onDelete }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tags, setTags] = useState(note.tags.join(', '));
  const [category, setCategory] = useState(note.category);
  const [isPinned, setIsPinned] = useState(note.isPinned);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setTags(note.tags.join(', '));
    setCategory(note.category);
    setIsPinned(note.isPinned);
    setIsSaved(true);
  }, [note]);

  const handleSave = () => {
    const updatedNote = {
      ...note,
      title,
      content,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      category,
      isPinned
    };
    onSave(updatedNote);
    setIsSaved(true);
  };

  const handleChange = () => {
    setIsSaved(false);
  };

  return (
    <div className="note-editor">
      <div className="editor-header">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            handleChange();
          }}
          placeholder="Note title"
          className="note-title-input"
        />
        <div className="editor-actions">
          <button
            className={`pin-btn ${isPinned ? 'pinned' : ''}`}
            onClick={() => {
              setIsPinned(!isPinned);
              handleChange();
            }}
            title="Pin note"
          >
            <FiPin />
          </button>
          <button className="save-btn" onClick={handleSave} disabled={isSaved}>
            <FiSave /> {isSaved ? 'Saved' : 'Save'}
          </button>
          <button className="delete-btn" onClick={() => onDelete(note._id)}>
            <FiTrash2 /> Delete
          </button>
        </div>
      </div>

      <textarea
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          handleChange();
        }}
        placeholder="Start typing your note here..."
        className="note-content-input"
      />

      <div className="editor-footer">
        <div className="footer-group">
          <label>Category:</label>
          <input
            type="text"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              handleChange();
            }}
            placeholder="Category"
          />
        </div>
        <div className="footer-group">
          <label>Tags:</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => {
              setTags(e.target.value);
              handleChange();
            }}
            placeholder="Separate tags with commas"
          />
        </div>
      </div>
    </div>
  );
}

export default NoteEditor;
