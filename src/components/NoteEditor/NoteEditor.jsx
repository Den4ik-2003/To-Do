import React from 'react';
import './NoteEditor.css';

const NoteEditor = (props) => {
  const [text, setText] = React.useState("")
  const [title, setTitle] = React.useState("")
  const [color, setColor] = React.useState("#000000")
  const [search, setSearch] = props.searchService

  return (
    <div className="NoteEditor">
      <div className="row">
        <div className="input-field col s5">
          <textarea value={title} onInput={(e) => setTitle(e.target.value)} id="enter_note" className="materialize-textarea"></textarea>
          <label htmlFor="enter_note">Enter note title...</label>
        </div>
        <div className="input-field col s5">
          <textarea value={text} onInput={(e) => setText(e.target.value)} id="enter_note" className="materialize-textarea"></textarea>
          <label htmlFor="enter_note">Enter note text...</label>
        </div>
        <div className="input-field col s1">
          <input value={color} onInput={(e) => setColor(e.target.value)} type="color" />
        </div>
        <div className="input-field col s1" onClick={() => props.add(title, text, color)}>
          <a className="btn-floating btn-large waves-effect waves-light red">
            <i className="material-icons" >add</i>
          </a>
        </div>
      </div>
      <div className="row">
        <div style={{margin : "0"}} className="input-field col s5 m0">
          <textarea value={search} onInput={(e) => setSearch(e.target.value)} id="enter_note" className="materialize-textarea"></textarea>
          <label htmlFor="enter_note">Enter search text...</label>
        </div>
      </div>
    </div>
  )
};

export default NoteEditor;
