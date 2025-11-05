import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTransactionById } from '../services/transactionService';
import { Transaction } from '../types/api';
import './TransactionPage.css';

const TransactionDetailPage = () => {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (!id) return;
    const fetchTransaction = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getTransactionById(id);
        setTransaction(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat detail transaksi');
      } finally {
        setIsLoading(false);
      }
    };
    fetchTransaction();
  }, [id]);

  if (isLoading) return <div className="loading-inline">Loading...</div>;
  if (error) return <div className="error-state">{error}</div>;
  if (!transaction) return <div className="empty-state">Transaksi tidak ditemukan.</div>;

  return (
    <div className="trx-detail-container">
      <h2>Detail Transaksi</h2>

      <div className="trx-summary-card">
        <p><strong>ID Transaksi:</strong> {transaction.id}</p>
        <p><strong>User:</strong> {transaction.user.username} ({transaction.user.email})</p>
        <p><strong>Tanggal:</strong> {new Date(transaction.transactionDate).toLocaleString('id-ID')}</p>
        <h3>Total Pembayaran: Rp {transaction.totalAmount.toLocaleString('id-ID')}</h3>
      </div>

      <h3 style={{ marginTop: '24px' }}>Item yang Dibeli:</h3>
      <div className="trx-item-list">
        {transaction.transactionDetails.map(item => (
          <div key={item.id} className="trx-item">
            <div>
              <p className="trx-item-title">
                <Link to={`/books/${item.bookId}`}>{item.book.title}</Link>
              </p>
              <p>({item.book.author})</p>
            </div>
            <div>
              <p>{item.quantity} x Rp {item.price.toLocaleString('id-ID')}</p>
              <p>Subtotal: Rp {item.subtotal.toLocaleString('id-ID')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionDetailPage;
