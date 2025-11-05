import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBooks } from '../services/bookService';
import { Book, BookQueryParams } from '../types/api';
import BookCard from '../components/common/BookCard';
import { useDebounce } from '../hooks/useDebounce';
import '../components/common/Common.css';

const BooksListPage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'createdAt' | 'title' | 'price'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const [author, setAuthor] = useState('');
  const [publisher, setPublisher] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const debouncedSearch = useDebounce(search, 500);
  const debouncedAuthor = useDebounce(author, 500);
  const debouncedPublisher = useDebounce(publisher, 500);
  const debouncedMinPrice = useDebounce(minPrice, 500);
  const debouncedMaxPrice = useDebounce(maxPrice, 500);

  useEffect(() => {
    const fetchBooks = async () => {
      setIsLoading(true);
      setError(null);

      const params: BookQueryParams = {
        page: currentPage,
        limit: 10,
        search: debouncedSearch || undefined,
        sortBy: sortBy,
        sortDir: sortDir,
        author: debouncedAuthor || undefined,
        publisher: debouncedPublisher || undefined,
        minPrice: debouncedMinPrice ? Number(debouncedMinPrice) : undefined,
        maxPrice: debouncedMaxPrice ? Number(debouncedMaxPrice) : undefined,
      };

      try {
        const response = await getBooks(params);
        setBooks(response.data);
        setTotalPages(response.pagination.totalPages);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat buku');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, [
    currentPage,
    debouncedSearch,
    sortBy,
    sortDir,
    debouncedAuthor,
    debouncedPublisher,
    debouncedMinPrice,
    debouncedMaxPrice
  ]);

  const resetFilters = () => {
    setSearch('');
    setSortBy('createdAt');
    setSortDir('desc');
    setAuthor('');
    setPublisher('');
    setMinPrice('');
    setMaxPrice('');
    setCurrentPage(1);
  };

  return (
    <div>
      <div className="page-header">
        <h2>Daftar Buku</h2>
        <Link to="/books/add">
          <button>+ Tambah Buku</button>
        </Link>
      </div>

      <div className="filter-controls">
        <div>
          <label htmlFor="search">Cari Judul/Penulis</label>
          <input
            id="search"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="author">Filter Penulis</label>
          <input
            id="author"
            type="text"
            placeholder="Filter by author..."
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="publisher">Filter Penerbit</label>
          <input
            id="publisher"
            type="text"
            placeholder="Filter by publisher..."
            value={publisher}
            onChange={(e) => setPublisher(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="minPrice">Harga Minimum</label>
          <input
            id="minPrice"
            type="number"
            placeholder="Rp Min..."
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="maxPrice">Harga Maksimum</label>
          <input
            id="maxPrice"
            type="number"
            placeholder="Rp Max..."
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sortBy">Urutkan</label>
          <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="createdAt">Terbaru</option>
            <option value="title">Judul</option>
            <option value="price">Harga</option>
          </select>
        </div>
        <div>
          <label htmlFor="sortDir">Arah</label>
          <select id="sortDir" value={sortDir} onChange={(e) => setSortDir(e.target.value as any)}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
        <div>
          <label>&nbsp;</label>
          <button onClick={resetFilters} style={{backgroundColor: 'var(--secondary-color)'}}>
            Reset Filter
          </button>
        </div>
      </div>

      {isLoading && <div className="loading-inline">Loading...</div>}
      {error && <div className="error-state">{error}</div>}
      {!isLoading && !error && books.length === 0 && (
        <div className="empty-state">Tidak ada buku yang ditemukan.</div>
      )}

      {!isLoading && !error && books.length > 0 && (
        <div className="card-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      <div className="pagination-controls">
        <button
          onClick={() => setCurrentPage(p => p - 1)}
          disabled={currentPage <= 1 || isLoading}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(p => p + 1)}
          disabled={currentPage >= totalPages || isLoading}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default BooksListPage;
