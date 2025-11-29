// src/pages/BookDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

export default function BookDetail({ books, onDelete }) {
  const { id } = useParams();
  const book = books.find(b => b.id === Number(id));

  if (!book) return <h2>Buku tidak ditemukan</h2>;

  return (
    <section>
      <h1>{book.title}</h1>
      <p><strong>Penulis:</strong> {book.author}</p>
      <p><strong>Penerbit:</strong> {book.publisher}</p>
      <p><strong>Tanggal Publikasi:</strong> {book.publishedDate}</p>
      <p><strong>Deskripsi:</strong></p>
      <p>{book.description}</p>
      <div style={{ marginTop: 16 }}>
        <Link to={`/edit/${book.id}`} className="btn">Edit</Link>
        <button className="btn danger" onClick={() => onDelete(book.id)} style={{ marginLeft: 8 }}>Hapus</button>
      </div>
    </section>
  );
}
