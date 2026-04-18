import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
    // get current invalid path
    const loc = useLocation();

    return (
        <div className="not-found">
            <h1 style={{ fontSize: '10rem', opacity: '0.1' }}>404</h1>
            <h2 style={{ fontSize: '2.5rem', marginTop: '-50px' }}>Oops! Page Not Found</h2>
            <p style={{ margin: '20px 0', fontSize: '1.2rem', color: '#64748b' }}>
                The requested URL <code>{loc.pathname}</code> is invalid.
            </p>
            <Link to="/" className="submit-btn" style={{ maxWidth: '200px' }}>
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
