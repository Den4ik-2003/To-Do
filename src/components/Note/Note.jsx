import React from 'react';
import './Note.css';

const Note = ({ data, onDelete }) => {
  const { id ,title, text, color } = data

  return (
    <div className="note card" style={{ backgroundColor: color }}>
      <div className="card-content white-text">
        <i className="material-icons close-icon" onClick={() => onDelete(id)}>close</i>
        <span className="card-title">{title}</span>
        <p>{text}</p>
      </div>
    </div>
  )
};

export default Note;
