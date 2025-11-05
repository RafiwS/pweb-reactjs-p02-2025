export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface DecodedToken {
  id: string;
  username: string;
  email: string;
  iat: number;
  exp: number;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface ApiError {
  success: boolean;
  message: string;
  error?: string;
}

export interface Genre {
  id: string;
  name: string;
}

export interface GenreResponse {
  success: boolean;
  message: string;
  data: Genre[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  publicationYear: number;
  isbn: string;
  price: number;
  stock: number;
  description: string | null;
  createdAt: string;
  genre: Genre;
}

export interface BookDetailResponse {
  success: boolean;
  message: string;
  data: Book;
}

export interface BookQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'title' | 'createdAt' | 'price';
  sortDir?: 'asc' | 'desc';
  author?: string;
  publisher?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface PaginatedBooksResponse {
  success: boolean;
  message: string;
  data: Book[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AddBookFormInput {
  title: string;
  writer: string;
  publisher: string;
  publication_year: string;
  price: string;
  stock_quantity: string;
  description: string;
  genre_id: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface TransactionDetailItem {
  id: string;
  bookId: string;
  quantity: number;
  price: number;
  subtotal: number;
  book: Book;
}

export interface Transaction {
  id: string;
  userId: string;
  totalAmount: number;
  transactionDate: string;
  user: User;
  transactionDetails: TransactionDetailItem[];
}

export interface TransactionDetailResponse {
  success: boolean;
  message: string;
  data: Transaction;
}

export interface TransactionQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'id' | 'totalAmount' | 'transactionDate';
  sortDir?: 'asc' | 'desc';
}

export interface PaginatedTransactionsResponse {
  success: boolean;
  message: string;
  data: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
