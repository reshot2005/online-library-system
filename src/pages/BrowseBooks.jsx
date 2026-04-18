import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { Search } from 'lucide-react';

const BrowseBooks = () => {
    // get category from url
    const { category } = useParams();
    // get books from store
    const books = useSelector((state) => state.books.booksList);
    
    const [search, setSearch] = useState('');

    // base result list
    let displayList = books;

    // apply category filter if present
    if (category) {
        displayList = displayList.filter(b => b.category.toLowerCase() === category.toLowerCase());
    }

    // apply search filter
    if (search) {
        displayList = displayList.filter(item => {
            return item.title.toLowerCase().includes(search.toLowerCase()) || 
                   item.author.toLowerCase().includes(search.toLowerCase());
        });
    }

    return (
        <div className="container" style={{ minHeight: '80vh', padding: '40px 0' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
                {category ? `Category: ${category}` : 'Browse All Books'}
            </h2>

            {/* Input for searching */}
            <div className="search-bar">
                <input 
                    type="text" 
                    className="search-input"
                    placeholder="Search by title or author name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Search size={20} style={{ position: 'absolute', right: '20px', top: '15px', color: '#94a3b8' }} />
            </div>

            {/* Grid for books */}
            <div className="book-grid">
                {displayList.length > 0 ? (
                    displayList.map(item => (
                        <BookCard key={item.id} book={item} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', marginTop: '40px' }}>
                        <h3>No books found in this section!</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BrowseBooks;
