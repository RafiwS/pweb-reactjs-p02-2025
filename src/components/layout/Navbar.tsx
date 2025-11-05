
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to={isAuthenticated ? "/books" : "/login"} className="navbar-brand">
          IT Literature Shop
        </NavLink>

        <div className="navbar-links">
          {isAuthenticated ? (
            <>
              <NavLink to="/books" className="nav-link">Buku</NavLink>
              <NavLink to="/transactions" className="nav-link">Transaksi</NavLink>
              <NavLink to="/cart" className="nav-link cart-link">
                Keranjang
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </NavLink>
              <div className="navbar-user">
                <span>Halo, {user?.username}</span>
                <button onClick={logout} className="nav-logout">Logout</button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="nav-link">Register</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
