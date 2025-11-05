import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BooksListPage from './pages/BooksListPage';
import BookDetailPage from './pages/BookDetailPage';
import AddBookPage from './pages/AddBookPage';
import CartPage from './pages/CartPage';
import TransactionsListPage from './pages/TransactionsListPage';
import TransactionDetailPage from './pages/TransactionDetailPage';

import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';

const AppLayout = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <div className="loading-fullscreen">Memuat sesi...</div>;
  }

  return (
    <>
      <Navbar />
      <main className="app-container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/books" element={<BooksListPage />} />
            <Route path="/books/add" element={<AddBookPage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/transactions" element={<TransactionsListPage />} />
            <Route path="/transactions/:id" element={<TransactionDetailPage />} />
          </Route>

          <Route
            path="/"
            element={<Navigate to={localStorage.getItem('authToken') ? '/books' : '/login'} replace />}
          />
        </Routes>
      </main>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
