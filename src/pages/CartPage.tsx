import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { createTransaction } from '../services/transactionService';
import './CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce((total, item) => {
    return total + (item.book.price * item.quantity);
  }, 0);

  const handleCheckout = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const itemsToCheckout = cartItems.map(item => ({
        bookId: item.book.id,
        quantity: item.quantity,
      }));

      const response = await createTransaction(itemsToCheckout);

      clearCart();
      navigate(`/transactions/${response.data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Checkout gagal');
      setIsLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return <div className="empty-state">Keranjang Anda kosong.</div>;
  }

  return (
    <div className="cart-container">
      <h2>Keranjang Belanja</h2>

      <div className="cart-list">
        {cartItems.map(item => (
          <div key={item.book.id} className="cart-item">
            <div className="cart-item-info">
              <h4>{item.book.title}</h4>
              <p>{item.quantity} x Rp {item.book.price.toLocaleString('id-ID')}</p>
              <p>Subtotal: Rp {(item.book.price * item.quantity).toLocaleString('id-ID')}</p>
            </div>
            <button onClick={() => removeFromCart(item.book.id)} className="danger">
              Hapus
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        {error && <div className="form-error">{error}</div>}
        <h3>Total: Rp {totalAmount.toLocaleString('id-ID')}</h3>
        <button onClick={handleCheckout} disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Checkout'}
        </button>
      </div>
    </div>
  );
};

export default CartPage;
