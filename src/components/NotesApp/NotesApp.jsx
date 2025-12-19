import React from "react";
import "./NotesApp.css";
import NoteEditor from "../NoteEditor/NoteEditor";
import NotesGrid from "../NotesGrid/NotesGrid";

const data = [
  { id: 1, title: "Classic Red Apple", text: "Lorem ipsum...", color: "#FF0000" },
  { id: 2, title: "Ocean Wave", text: "Lorem ipsum...", color: "#00BFFF" },
  { id: 3, title: "Golden Sunflower", text: "Lorem ipsum...", color: "#FFD700" },
  { id: 4, title: "Forest Pine", text: "Lorem ipsum...", color: "#228B22" },
  { id: 5, title: "Midnight Sky", text: "Lorem ipsum...", color: "#191970" },
  { id: 6, title: "Lavender Field", text: "Lorem ipsum...", color: "#E6E6FA" },
  { id: 7, title: "Coral Reef", text: "Lorem ipsum...", color: "#FF7F50" },
  { id: 8, title: "Charcoal Stone", text: "Lorem ipsum...", color: "#36454F" },
  { id: 9, title: "Sunset Orange", text: "Lorem ipsum...", color: "#FF4500" },
  { id: 10, title: "Mint Leaf", text: "Lorem ipsum...", color: "#98FF98" },
];
 
const NotesApp = () => {
  const [notes, setNotes] = React.useState(data)
  const [search, setSearch] = React.useState("")

  const handleNodeAdd = (title ,text, color) => {
    if (title && text) {
      const newNote = {
        id: notes.length + 1,
        title: title,
        text: text,
        color: color
      }
      console.log(newNote.id)
      setNotes([...notes, newNote])
    }
  }

  const handleDeleteNode = (nodeId) => {
    console.log(nodeId)
    const allNodes =  notes.filter((note) => note.id !== nodeId)
    allNodes.forEach((note, i) => {
      note.id = i + 1
    })
    setNotes(allNodes)
  }

  return (
    <div className="NotesApp">
    <NoteEditor add={handleNodeAdd} searchService={[search, setSearch]}/>
    <NotesGrid notes={notes} onDelete={handleDeleteNode} searchValue={search}/>
  </div>
  )
};
 
export default NotesApp;