import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGenres, createBook } from '../services/bookService';
import { Genre, AddBookFormInput } from '../types/api';
import '../components/common/Common.css';

const AddBookPage = () => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [form, setForm] = useState<AddBookFormInput>({
    title: '',
    writer: '',
    publisher: '',
    publication_year: '',
    price: '',
    stock_quantity: '',
    description: '',
    genre_id: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getGenres();
        setGenres(response.data);
      } catch (err) {
        console.error('Gagal memuat genres');
      }
    };
    fetchGenres();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.writer || !form.publisher || !form.publication_year || !form.price || !form.stock_quantity || !form.genre_id) {
      setError('Semua field wajib diisi, kecuali deskripsi.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await createBook(form);
      navigate('/books');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal menambahkan buku');
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: '600px' }}>
      <h2>Tambah Buku Baru</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Judul Buku</label>
          <input id="title" name="title" type="text" value={form.title} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="writer">Penulis</label>
          <input id="writer" name="writer" type="text" value={form.writer} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="publisher">Penerbit</label>
          <input id="publisher" name="publisher" type="text" value={form.publisher} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="publication_year">Tahun Terbit</label>
          <input id="publication_year" name="publication_year" type="number" value={form.publication_year} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="price">Harga</label>
          <input id="price" name="price" type="number" value={form.price} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="stock_quantity">Stok</label>
          <input id="stock_quantity" name="stock_quantity" type="number" value={form.stock_quantity} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="genre_id">Genre</label>
          <select id="genre_id" name="genre_id" value={form.genre_id} onChange={handleChange}>
            <option value="" disabled>Pilih Genre</option>
            {genres.map(genre => (
              <option key={genre.id} value={genre.id}>{genre.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="description">Deskripsi</label>
          <textarea id="description" name="description" value={form.description} onChange={handleChange} rows={4} />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Menyimpan...' : 'Simpan Buku'}
        </button>
      </form>
    </div>
  );
};

export default AddBookPage;
