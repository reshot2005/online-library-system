import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

// Book card component to show basic info
const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img 
        src={book.cover || "https://images.unsplash.com/photo-1543005814-14b24e17a3ab?q=80&w=400&h=600&auto=format&fit=crop"} 
        alt={book.title} 
        className="card-img"
      />
      <div className="card-body">
        <h3 className="card-title">{book.title}</h3>
        <p className="card-author">by {book.author}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', color: '#f59e0b' }}>
          <Star size={16} fill="#f59e0b" />
          <span>{book.rating}</span>
        </div>
      </div>
      <div className="card-footer">
        {/* Link to details page dynamic route */}
        <Link to={`/book/${book.id}`} className="view-btn">
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
