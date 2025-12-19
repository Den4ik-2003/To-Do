import React from 'react';
import './Menu.css';
import { NavLink } from 'react-router-dom';

const setActive = ({ isActive }) => (isActive ? "active" : "")

const Menu = () => (
  <nav>
    <div className="nav-wrapper">
      <NavLink className="brand-logo" to="/about">Notes App</NavLink>
      <ul id="nav-mobile" className="right hide-on-med-and-down">
        <li>
          <NavLink className={setActive} to="/about">About</NavLink>
        </li>
        <li>
          <NavLink className={setActive} to="/notes">Notes</NavLink>
        </li>
        <li>
          <NavLink className={setActive} to="/todo">Todo</NavLink>
        </li>
      </ul>
    </div>
  </nav>
);

export default Menu;
