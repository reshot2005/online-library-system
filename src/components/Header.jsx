import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Header = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        {/* Logo section - Simple and clean */}
        <NavLink to="/" className="logo">
          <BookOpen size={28} />
          <span>MyLibrary</span>
        </NavLink>

        {/* Navigation links - active class handle by NavLink */}
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/books" className="nav-link">Browse Books</NavLink>
          <NavLink to="/add-book" className="nav-link">Add Book</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Header;
