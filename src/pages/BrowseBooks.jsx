import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { Search } from 'lucide-react';

const BrowseBooks = () => {
    // URL se category le rahe hai
    const { category } = useParams();
    // Redux se list mangwayi
    const list = useSelector((state) => state.books.booksList);
    
    const [search, setSearch] = useState('');

    // Filtering logic thoda simple rakha hai
    let results = list;

    // agar category select ki hai to filter karo
    if (category) {
        results = results.filter(b => b.category.toLowerCase() === category.toLowerCase());
    }

    // search bar filter logic
    if (search) {
        results = results.filter(item => {
            return item.title.toLowerCase().includes(search.toLowerCase()) || 
                   item.author.toLowerCase().includes(search.toLowerCase());
        });
    }

    return (
        <div className="container" style={{ minHeight: '80vh', padding: '40px 0' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
                {category ? `Category: ${category}` : 'Explore All Books'}
            </h2>

            {/* Search inputs */}
            <div className="search-bar">
                <input 
                    type="text" 
                    className="search-input"
                    placeholder="Search by title/author..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Search size={20} style={{ position: 'absolute', right: '20px', top: '15px', color: '#94a3b8' }} />
            </div>

            {/* Books display grid */}
            <div className="book-grid">
                {results.length > 0 ? (
                    results.map(bookData => (
                        <BookCard key={bookData.id} book={bookData} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', marginTop: '40px' }}>
                        <h3>Abhi yahan kuch nahi hai!</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BrowseBooks;
