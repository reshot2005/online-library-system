import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import BookCard from '../components/BookCard';

const Home = () => {
    const navigate = useNavigate();
    // fetch books from redux
    const books = useSelector((state) => state.books.booksList);
    
    // collection categories
    const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Biography", "Self-Help"];
    
    // sort by rating for popularity
    const popularBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);

    return (
        <div className="container">
            {/* Landing welcome message */}
            <section className="hero">
                <h1>Welcome to Digital Library</h1>
                <p>Explore our wide collection of books and authors!</p>
            </section>

            {/* Display categories */}
            <section className="page-section">
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Book Categories</h2>
                <div className="category-grid">
                    {categories.map((cat) => (
                        <div 
                            key={cat} 
                            className="category-chip"
                            onClick={() => navigate(`/books/${cat}`)}
                        >
                            {cat}
                        </div>
                    ))}
                </div>
            </section>

            {/* Top books section */}
            <section className="page-section">
                <h2 style={{ marginBottom: '20px' }}>Most Popular Books</h2>
                <div className="book-grid">
                    {popularBooks.map(bk => (
                        <BookCard key={bk.id} book={bk} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
