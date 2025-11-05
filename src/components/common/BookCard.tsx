import React from 'react';
import { Book } from '../../types/api';
import { Link } from 'react-router-dom';
import './Common.css';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p className="card-author">by {book.author}</p>
      <p className="card-genre">{book.genre.name}</p>
      <p className="card-stock">Stok: {book.stock > 0 ? book.stock : 'Habis'}</p>
      <h4 className="card-price">Rp {book.price.toLocaleString('id-ID')}</h4>
      <Link to={`/books/${book.id}`} className="card-link">
        Lihat Detail
      </Link>
    </div>
  );
};

export default BookCard;
