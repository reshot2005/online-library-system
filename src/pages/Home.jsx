import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import BookCard from '../components/BookCard';

const Home = () => {
    const navigate = useNavigate();
    // Redux se books le rahe hai
    const books = useSelector((state) => state.books.items);
    
    // Categories list - as per requirement
    const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Biography", "Self-Help"];
    
    // Sirf top 4 popular books dikha rahe hai (rating wise)
    const popularBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);

    return (
        <div className="container">
            {/* Hero Section - Welcome message ke liye */}
            <section className="hero">
                <h1>Welcome to My Library</h1>
                <p>Khidki kholiye aur kitabon ki duniya mein kho jayiye!</p>
            </section>

            {/* Categories Section */}
            <section className="page-section">
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Our Collections</h2>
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

            {/* Popular Books Section */}
            <section className="page-section">
                <h2 style={{ marginBottom: '20px' }}>Popular Books</h2>
                <div className="book-grid">
                    {popularBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
