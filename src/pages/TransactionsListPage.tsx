import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTransactions } from '../services/transactionService';
import { Transaction, TransactionQueryParams } from '../types/api';
import { useDebounce } from '../hooks/useDebounce';
import './TransactionPage.css';

const TransactionsListPage = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'transactionDate' | 'id' | 'totalAmount'>('transactionDate');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const fetchTransactions = async () => {
      setIsLoading(true);
      setError(null);

      const params: TransactionQueryParams = {
        page: currentPage,
        limit: 10,
        search: debouncedSearch || undefined,
        sortBy: sortBy,
        sortDir: sortDir,
      };

      try {
        const response = await getTransactions(params);
        setTransactions(response.data);
        setTotalPages(response.pagination.totalPages);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat transaksi');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, [currentPage, debouncedSearch, sortBy, sortDir]);

  return (
    <div>
      <div className="page-header">
        <h2>Riwayat Transaksi</h2>
      </div>

      <div className="filter-controls">
        <div>
          <label htmlFor="search">Cari ID Transaksi</label>
          <input
            id="search"
            type="text"
            placeholder="Cari berdasarkan ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sortBy">Urutkan Berdasarkan</label>
          <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="transactionDate">Tanggal</option>
            <option value="id">ID</option>
            <option value="totalAmount">Total</option>
          </select>
        </div>
        <div>
          <label htmlFor="sortDir">Arah</label>
          <select id="sortDir" value={sortDir} onChange={(e) => setSortDir(e.target.value as any)}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      {isLoading && <div className="loading-inline">Loading...</div>}
      {error && <div className="error-state">{error}</div>}

      {!isLoading && !error && transactions.length === 0 ? (
        <div className="empty-state">Belum ada transaksi.</div>
      ) : (
        <div className="transaction-list">
          {transactions.map(trx => (
            <div key={trx.id} className="transaction-item">
              <div>
                <p className="trx-id">ID: {trx.id}</p>
                <p><strong>Tanggal:</strong> {new Date(trx.transactionDate).toLocaleString('id-ID')}</p>
              </div>
              <div>
                <p><strong>User:</strong> {trx.user.username}</p>
                <p className="trx-total">Total: Rp {trx.totalAmount.toLocaleString('id-ID')}</p>
              </div>
              <Link to={`/transactions/${trx.id}`}>Lihat Detail</Link>
            </div>
          ))}
        </div>
      )}

      <div className="pagination-controls">
        <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage <= 1 || isLoading}>
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage >= totalPages || isLoading}>
          Next
        </button>
      </div>
    </div>
  );
};

export default TransactionsListPage;
