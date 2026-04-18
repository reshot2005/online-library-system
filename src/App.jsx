import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import BrowseBooks from './pages/BrowseBooks';
import BookDetails from './pages/BookDetails';
import AddBook from './pages/AddBook';
import NotFound from './pages/NotFound';

// Layout component to handle header visibility
const LayoutPortal = ({ children }) => {
  const location = useLocation();
  
  // valid paths check for 404 requirement
  const baseRoutes = ['/', '/books', '/add-book'];
  const isDynamicMatch = location.pathname.startsWith('/book/') || location.pathname.startsWith('/books/');
  
  // show header only on valid routes
  const headerVisible = baseRoutes.includes(location.pathname) || isDynamicMatch;

  return (
    <>
      {headerVisible && <Header />}
      <main>
        {children}
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <LayoutPortal>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BrowseBooks />} />
          <Route path="/books/:category" element={<BrowseBooks />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBook />} />
          {/* fallback for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LayoutPortal>
    </Router>
  );
}

export default App;
