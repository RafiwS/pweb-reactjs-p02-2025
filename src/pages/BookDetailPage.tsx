import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById, deleteBook } from '../services/bookService';
import { Book } from '../types/api';
import { useCart } from '../contexts/CartContext';
import './DetailPage.css';

const BookDetailPage = () => {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;
    const fetchBook = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getBookById(id);
        setBook(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat detail buku');
      } finally {
        setIsLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    const isConfirmed = window.confirm('Apakah Anda yakin ingin menghapus buku ini?');
    if (isConfirmed) {
      try {
        await deleteBook(id);
        navigate('/books');
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal menghapus buku');
      }
    }
  };

  const handleAddToCart = () => {
    if (book) {
      addToCart(book, quantity);
      alert(`${quantity} ${book.title} ditambahkan ke keranjang!`);
    }
  };

  if (isLoading) return <div className="loading-inline">Loading...</div>;
  if (error) return <div className="error-state">{error}</div>;
  if (!book) return <div className="empty-state">Buku tidak ditemukan.</div>;

  return (
    <div className="detail-container">
      <h2>{book.title}</h2>

      <div className="detail-content">
        <div className="detail-info">
          <p><strong>Penulis:</strong> {book.author}</p>
          <p><strong>Penerbit:</strong> {book.publisher}</p>
          <p><strong>Tahun Terbit:</strong> {book.publicationYear}</p>
          <p><strong>Genre:</strong> {book.genre.name}</p>
          <p><strong>ISBN:</strong> {book.isbn}</p>
          <p><strong>Deskripsi:</strong> {book.description || '-'}</p>
        </div>

        <div className="detail-actions">
          <div className="detail-price">Rp {book.price.toLocaleString('id-ID')}</div>
          <p>Stok: {book.stock}</p>
          <div className="detail-cart-add">
            <label htmlFor="quantity">Jumlah: </label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
              min="1"
              max={book.stock}
            />
          </div>
          <button onClick={handleAddToCart} disabled={quantity > book.stock || book.stock <= 0}>
            {book.stock <= 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
          </button>
          <button onClick={handleDelete} className="danger">
            Hapus Buku
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;
