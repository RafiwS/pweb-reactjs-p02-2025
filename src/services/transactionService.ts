import apiClient from '../lib/axios';
import {
  PaginatedTransactionsResponse,
  TransactionDetailResponse,
  TransactionQueryParams
} from '../types/api';

interface CheckoutItem {
  bookId: string;
  quantity: number;
}

export const createTransaction = async (items: CheckoutItem[]) => {
  const response = await apiClient.post<TransactionDetailResponse>('/transactions', { items });
  return response.data;
};

export const getTransactions = async (params: TransactionQueryParams) => {
  const response = await apiClient.get<PaginatedTransactionsResponse>('/transactions', {
    params,
  });
  return response.data;
};

export const getTransactionById = async (id: string) => {
  const response = await apiClient.get<TransactionDetailResponse>(`/transactions/${id}`);
  return response.data;
};
