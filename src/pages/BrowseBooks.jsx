import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { Search } from 'lucide-react';

const BrowseBooks = () => {
    // Dynamic route param fetch kar rahe hai
    const { category } = useParams();
    const books = useSelector((state) => state.books.items);
    const [searchTerm, setSearchTerm] = useState("");

    // Pehle category se filter kiya phir search term apply karke
    const filteredBooks = books.filter(book => {
        const matchesCategory = category ? book.category.toLowerCase() === category.toLowerCase() : true;
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             book.author.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="container page-section">
            <h1 style={{ marginBottom: '30px', textAlign: 'center' }}>
                {category ? `${category} Books` : "All Collections"}
            </h1>

            {/* Search Bar - Req 2 point 4 */}
            <div className="search-bar">
                <input 
                    type="text" 
                    placeholder="Search by title or author..." 
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search size={20} style={{ position: 'absolute', right: '20px', top: '15px', color: '#64748b' }} />
            </div>

            {/* Book Grid */}
            {filteredBooks.length > 0 ? (
                <div className="book-grid">
                    {filteredBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '50px' }}>
                    <h3>Chalo kuch nahi mila! Please try something else.</h3>
                    <Link to="/books" style={{ color: '#6366f1', marginTop: '10px', display: 'block' }}>See all books</Link>
                </div>
            )}
        </div>
    );
};

export default BrowseBooks;
