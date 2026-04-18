import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Star, ArrowLeft } from 'lucide-react';

const BookDetails = () => {
    // get book id from params
    const { id } = useParams();
    const books = useSelector((state) => state.books.booksList);
    
    // find matching book
    const book = books.find(b => b.id.toString() === id);

    if (!book) {
        return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
            <h2>Book details not found!</h2>
            <Link to="/books">Return to Library</Link>
        </div>;
    }

    return (
        <div className="container page-section">
            <Link to="/books" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '30px' }}>
                <ArrowLeft size={18} /> Back to Browse
            </Link>

            <div className="details-container">
                <div>
                    <img 
                        src={book.cover || "https://images.unsplash.com/photo-1543005814-14b24e17a3ab?q=80&w=400&h=600&auto=format&fit=crop"} 
                        alt={book.title} 
                        className="details-img"
                    />
                </div>
                <div>
                    <h1 className="details-title">{book.title}</h1>
                    <h3 style={{ color: '#64748b', marginBottom: '20px' }}>by {book.author}</h3>
                    
                    <div className="rating-badge">
                        <Star size={16} fill="#92400e" />
                        <span>Rating: {book.rating} / 5</span>
                    </div>

                    <div style={{ marginTop: '20px' }}>
                        <h4>Book Overview</h4>
                        <p style={{ marginTop: '10px', fontSize: '1.1rem', color: '#334155' }}>
                            {book.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
