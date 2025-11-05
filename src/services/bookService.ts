import apiClient from '../lib/axios';
import {
  PaginatedBooksResponse,
  BookDetailResponse,
  GenreResponse,
  AddBookFormInput,
  BookQueryParams
} from '../types/api';

export const getBooks = async (params: BookQueryParams) => {
  const response = await apiClient.get<PaginatedBooksResponse>('/books', {
    params,
  });
  return response.data;
};

export const getBookById = async (id: string) => {
  const response = await apiClient.get<BookDetailResponse>(`/books/${id}`);
  return response.data;
};

export const getGenres = async () => {
  const response = await apiClient.get<GenreResponse>('/genre');
  return response.data;
};

export const createBook = async (data: AddBookFormInput) => {
  const response = await apiClient.post('/books', data);
  return response.data;
};

export const deleteBook = async (id: string) => {
  const response = await apiClient.delete(`/books/${id}`);
  return response.data;
};
