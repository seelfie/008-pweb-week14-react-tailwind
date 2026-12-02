import type { Review, ReviewInput } from './types';

const BASE = '/reviews';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.');
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.message ?? `Permintaan gagal (${res.status}).`);
  }
  return body as T;
}

export const getReviews = () => request<Review[]>(BASE);

export const createReview = (data: ReviewInput) =>
  request<Review>(BASE, { method: 'POST', body: JSON.stringify(data) });

export const updateReview = (id: number, data: ReviewInput) =>
  request<Review>(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteReview = (id: number) =>
  request<{ message: string }>(`${BASE}/${id}`, { method: 'DELETE' });