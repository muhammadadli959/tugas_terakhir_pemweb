// src/pages/AddBook.jsx
import React from "react";
import { useParams } from "react-router-dom";
import BookForm from "../components/BookForm";

export default function AddBook({ onAdd, books = [], onUpdate, editMode }) {
  const { id } = useParams();
  const bookId = id ? Number(id) : null;
  const existing = books.find(b => b.id === bookId) || {};

  const handleAdd = (form) => {
    if (editMode && onUpdate && bookId) {
      onUpdate(bookId, form);
    } else if (onAdd) {
      onAdd(form);
    }
  };

  return (
    <section>
      <h1>{editMode ? "Edit Buku" : "Tambah Buku"}</h1>
      <BookForm initial={editMode ? existing : {}} onSubmit={handleAdd} />
    </section>
  );
}
