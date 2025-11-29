// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import initialBooks from "./data";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddBook from "./pages/AddBook";
import BookDetail from "./pages/BookDetail";
import "./styles/global.css";

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const navigate = useNavigate();

  const addBook = (book) => {
    const newBook = { ...book, id: Date.now() };
    setBooks(prev => [newBook, ...prev]);
    navigate("/");
  };

  const updateBook = (id, updated) => {
    setBooks(prev => prev.map(b => (b.id === id ? { ...b, ...updated } : b)));
    navigate(`/book/${id}`);
  };

  const deleteBook = (id) => {
    setBooks(prev => prev.filter(b => b.id !== id));
    navigate("/");
  };

  return (
    <div>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home books={books} onDelete={deleteBook} />} />
          <Route path="/add" element={<AddBook onAdd={addBook} />} />
          <Route path="/book/:id" element={<BookDetail books={books} onDelete={deleteBook} onUpdate={updateBook} />} />
          <Route path="/edit/:id" element={<AddBook books={books} onAdd={addBook} onUpdate={updateBook} editMode />} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}
