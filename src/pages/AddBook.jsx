import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../redux/bookSlice';

const AddBook = () => {
    const dispatch = useDispatch();
    const nav = useNavigate(); // short name for navigate

    // form values yahan store hongi
    const [vals, setVals] = useState({
        title: '',
        author: '',
        category: '',
        rating: '',
        description: ''
    });

    const [errs, setErrs] = useState({});

    // form validate karne ka function
    const checkForm = () => {
        let e = {};
        if (!vals.title) e.title = "Bhai title to likho!";
        if (!vals.author) e.author = "Author missing hai";
        if (!vals.category) e.category = "Please select category";
        if (!vals.rating) e.rating = "Rating zaroori hai";
        if (vals.rating < 1 || vals.rating > 5) e.rating = "1 se 5 ke beech rating rakho";
        
        setErrs(e);
        // agar object empty hai matlab koi error nahi
        return Object.keys(e).length === 0;
    }

    const onFormSubmit = (e) => {
        e.preventDefault();
        
        console.log("Submit button dabaya!"); // manual debug log

        if (checkForm()) {
            dispatch(addBook(vals));
            // add hone ke baad browse page pe le jao
            nav('/books');
        } else {
            console.log("Validation fail ho gayi :(");
        }
    }

    return (
        <div className="container" style={{ padding: '60px 0' }}>
            <div className="form-container">
                <h2 style={{ marginBottom: '20px', color: '#6366f1' }}>Add New Book</h2>
                <form onSubmit={onFormSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder="Book ka naam..."
                            value={vals.title}
                            onChange={(e) => setVals({...vals, title: e.target.value})}
                        />
                        {errs.title && <span className="error-text">{errs.title}</span>}
                    </div>

                    <div className="form-group">
                        <label>Author</label>
                        <input 
                            type="text" 
                            className="form-control"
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
                            <option value="">Select...</option>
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
                            value={vals.description}
                            onChange={(e) => setVals({...vals, description: e.target.value})}
                        />
                    </div>

                    <button type="submit" className="submit-btn" style={{ marginTop: '10px' }}>
                        Add Book
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
