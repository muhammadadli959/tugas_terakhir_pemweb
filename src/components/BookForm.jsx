// src/components/BookForm.jsx
import React, { useState, useEffect } from "react";
import "../styles/bookform.css";

export default function BookForm({ initial = {}, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    publishedDate: "",
    description: "",
    ...initial
  });

  useEffect(() => {
    setForm(prev => ({ ...prev, ...initial }));
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.author) {
      alert("Judul dan penulis harus diisi.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form className="book-form" onSubmit={submit}>
      <label>
        Judul
        <input name="title" value={form.title} onChange={handleChange} />
      </label>
      <label>
        Penulis
        <input name="author" value={form.author} onChange={handleChange} />
      </label>
      <label>
        Penerbit
        <input name="publisher" value={form.publisher} onChange={handleChange} />
      </label>
      <label>
        Tanggal Publikasi
        <input name="publishedDate" type="date" value={form.publishedDate} onChange={handleChange} />
      </label>
      <label>
        Deskripsi
        <textarea name="description" value={form.description} onChange={handleChange} />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn primary">Simpan</button>
      </div>
    </form>
  );
}
