import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
    // Current route dikhane ke liye requirement 5
    const location = useLocation();

    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Oops! Yeh raasta galat hai.</h2>
            <p style={{ margin: '20px 0' }}>
                The path <code>{location.pathname}</code> doesn't exist.
            </p>
            <Link to="/" className="submit-btn" style={{ maxWidth: '200px' }}>
                Go Back Home
            </Link>
        </div>
    );
};

export default NotFound;
