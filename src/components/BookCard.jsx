// src/components/BookCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/bookcard.css";

export default function BookCard({ book, onDelete }) {
  return (
    <article className="book-card">
      <div className="book-card-body">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-meta">{book.author} • {new Date(book.publishedDate).getFullYear()}</p>
        <p className="book-pub">{book.publisher}</p>
        <p className="book-desc">{book.description}</p>
        <div className="book-actions">
          <Link to={`/book/${book.id}`} className="btn">Details</Link>
          <Link to={`/edit/${book.id}`} className="btn">Edit</Link>
          <button className="btn danger" onClick={() => onDelete(book.id)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
