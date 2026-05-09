import axios from 'axios';
import {API_BASE_URL} from '../constants';
import type {Product} from '../types';

/**
 * Axios instance scoped to the Fake Store API.
 * Timeout is set conservatively to avoid hanging requests.
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Fetch all products from the API.
 * The FakeStore API does not support server-side pagination,
 * so we fetch everything and paginate client-side.
 */
export const fetchAllProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<Product[]>('/products');
  return response.data;
};

export default apiClient;
