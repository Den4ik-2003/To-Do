import React from "react";
import "./NotesPage.css";
import NotesApp from "../../components/NotesApp/NotesApp";
 
const NotesPage = () => (
  <div className="NotesPage">
    <div className="container">
      <h1>Notes Page</h1>
      <NotesApp />
    </div>
  </div>
);
 
export default NotesPage;