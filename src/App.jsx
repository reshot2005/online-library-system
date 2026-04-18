import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import BrowseBooks from './pages/BrowseBooks';
import BookDetails from './pages/BookDetails';
import AddBook from './pages/AddBook';
import NotFound from './pages/NotFound';

// Layout wrapper for header logic
const LayoutWrapper = ({ children }) => {
  const loc = useLocation();
  
  // paths handle kar rahe hai for 404 requirement
  const headerPaths = ['/', '/books', '/add-book'];
  const isDetail = loc.pathname.startsWith('/book/');
  const isBrowse = loc.pathname.startsWith('/books/');
  
  // agar undefined route hai to header mat dikhao
  const showHeader = headerPaths.includes(loc.pathname) || isDetail || isBrowse;

  return (
    <>
      {showHeader && <Header />}
      <main>
        {children}
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BrowseBooks />} />
          <Route path="/books/:category" element={<BrowseBooks />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBook />} />
          {/* generic path for all errors */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
