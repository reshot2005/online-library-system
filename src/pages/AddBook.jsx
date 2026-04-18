import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../redux/bookSlice';

const AddBook = () => {
    const dispatch = useDispatch();
    const nav = useNavigate();

    // initial values for form
    const [vals, setVals] = useState({
        title: '',
        author: '',
        category: '',
        rating: '',
        description: ''
    });

    const [errs, setErrs] = useState({});

    // check if all fields are filled
    const validateForm = () => {
        let e = {};
        if (!vals.title.trim()) e.title = "Please enter book title";
        if (!vals.author.trim()) e.author = "Author name required";
        if (!vals.category) e.category = "Select a category";
        if (!vals.rating) e.rating = "Rating required";
        if (vals.rating < 1 || vals.rating > 5) e.rating = "Rating must be 1 to 5";
        
        setErrs(e);
        return Object.keys(e).length === 0;
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        
        // submit if valid
        if (validateForm()) {
            dispatch(addBook({ ...vals, rating: parseFloat(vals.rating) }));
            // redirect to browse
            nav('/books');
        }
    }

    return (
        <div className="container" style={{ padding: '60px 0' }}>
            <div className="form-container">
                <h2 style={{ marginBottom: '20px', color: '#6366f1' }}>Add New Book</h2>
                <form onSubmit={handleFormSubmit}>
                    <div className="form-group">
                        <label>Book Title</label>
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder="Enter title..."
                            value={vals.title}
                            onChange={(e) => setVals({...vals, title: e.target.value})}
                        />
                        {errs.title && <span className="error-text">{errs.title}</span>}
                    </div>

                    <div className="form-group">
                        <label>Author Name</label>
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder="Enter author..."
                            value={vals.author}
                            onChange={(e) => setVals({...vals, author: e.target.value})}
                        />
                        {errs.author && <span className="error-text">{errs.author}</span>}
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select 
                            className="form-control"
                            value={vals.category}
                            onChange={(e) => setVals({...vals, category: e.target.value})}
                        >
                            <option value="">Choose category</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Non-Fiction">Non-Fiction</option>
                            <option value="Sci-Fi">Sci-Fi</option>
                        </select>
                        {errs.category && <span className="error-text">{errs.category}</span>}
                    </div>

                    <div className="form-group">
                        <label>Rating (1-5)</label>
                        <input 
                            type="number" 
                            className="form-control"
                            placeholder="Rate book..."
                            value={vals.rating}
                            onChange={(e) => setVals({...vals, rating: e.target.value})}
                        />
                        {errs.rating && <span className="error-text">{errs.rating}</span>}
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea 
                            className="form-control"
                            rows="3"
                            placeholder="Write short description..."
                            value={vals.description}
                            onChange={(e) => setVals({...vals, description: e.target.value})}
                        />
                    </div>

                    <button type="submit" className="submit-btn" style={{ marginTop: '10px' }}>
                        Submit Details
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
