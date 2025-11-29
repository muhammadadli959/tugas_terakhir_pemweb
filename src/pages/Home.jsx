// src/pages/Home.jsx
import React from "react";
import BookCard from "../components/BookCard";
import "../styles/global.css";

export default function Home({ books, onDelete }) {
  return (
    <section>
      <h1>Daftar Buku</h1>
      <div className="books-grid">
        {books.length === 0 ? (
          <p>Tidak ada buku. Tambah buku baru.</p>
        ) : (
          books.map(b => <BookCard key={b.id} book={b} onDelete={onDelete} />)
        )}
      </div>
    </section>
  );
}
