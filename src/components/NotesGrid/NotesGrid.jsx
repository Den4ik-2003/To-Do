import React from 'react';
import './NotesGrid.css';
import Note from '../Note/Note.jsX';
import Masonry from 'masonry-layout';

const NotesGrid = ({ notes, onDelete, searchValue }) => {
  React.useEffect(() => {
    let msnry = new Masonry(".NotesGrid", {
      itemSelector: ".note",
      columnWidth: 200,
      gutter: 10,
    });
  }, [notes, searchValue]);

  return (
    <div className="NotesGrid">
      {notes
        .filter((note) => note.title.toLowerCase().includes(searchValue.toLowerCase()))
        .map((note) => (
          <Note key={note.id} data={note} onDelete={onDelete} />
        ))}
    </div>
  )
};

export default NotesGrid;
