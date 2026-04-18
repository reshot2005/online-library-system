import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../redux/bookSlice';

const AddBook = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Local form state
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        description: "",
        rating: "",
        category: ""
    });

    // Error state list validation ke liye
    const [errors, setErrors] = useState({});

    // Validations function
    const validate = () => {
        let tempErrors = {};
        if (!formData.title.trim()) tempErrors.title = "Title to daalo!";
        if (!formData.author.trim()) tempErrors.author = "Author ka naam chahiye!";
        if (!formData.description.trim()) tempErrors.description = "Bhai description bhi add karo!";
        if (!formData.category) tempErrors.category = "Category select karna bhul gaye?";
        if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
            tempErrors.rating = "Rating 1 se 5 ke bich honi chahiye!";
        }
        
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Agar validation pass hui toh hi add karenge
        if (validate()) {
            dispatch(addBook({ ...formData, rating: parseFloat(formData.rating) }));
            // Browse page par redirect - requirement point 4
            navigate("/books");
        }
    };

    return (
        <div className="container page-section">
            <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Add a New Masterpiece</h1>
            
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Book Title</label>
                        <input 
                            type="text" 
                            className="form-control"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                        />
                        {errors.title && <p className="error-text">{errors.title}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Author Name</label>
                        <input 
                            type="text" 
                            className="form-control"
                            value={formData.author}
                            onChange={(e) => setFormData({...formData, author: e.target.value})}
                        />
                        {errors.author && <p className="error-text">{errors.author}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select 
                            className="form-control"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                        >
                            <option value="">Select Category</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Non-Fiction">Non-Fiction</option>
                            <option value="Sci-Fi">Sci-Fi</option>
                            <option value="Biography">Biography</option>
                            <option value="Self-Help">Self-Help</option>
                        </select>
                        {errors.category && <p className="error-text">{errors.category}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Rating (1-5)</label>
                        <input 
                            type="number" 
                            step="0.1"
                            className="form-control"
                            value={formData.rating}
                            onChange={(e) => setFormData({...formData, rating: e.target.value})}
                        />
                        {errors.rating && <p className="error-text">{errors.rating}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea 
                            rows="4" 
                            className="form-control"
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        ></textarea>
                        {errors.description && <p className="error-text">{errors.description}</p>}
                    </div>

                    <button type="submit" className="submit-btn">Add Book Now</button>
                </form>
            </div>
        </div>
    );
};

export default AddBook;
