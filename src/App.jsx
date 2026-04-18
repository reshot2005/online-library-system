import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import BrowseBooks from './pages/BrowseBooks';
import BookDetails from './pages/BookDetails';
import AddBook from './pages/AddBook';
import NotFound from './pages/NotFound';

// Ek separate wrapper component banaya taki Header ki visibility handle kar sakein
const AppContent = () => {
  const location = useLocation();
  
  // Routes list for checking validity
  const validRoutes = ["/", "/books", "/add-book"];
  const isDynamicRoute = location.pathname.startsWith("/book/") || location.pathname.startsWith("/books/");
  
  // Requirement 5: Header should not be in 404 page
  // Hum simple check karte hai agar current path kisi valid route se match nahi karta
  const is404 = !validRoutes.includes(location.pathname) && !isDynamicRoute;

  return (
    <>
      {!is404 && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BrowseBooks />} />
          <Route path="/books/:category" element={<BrowseBooks />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
