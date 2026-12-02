export const GENRE = ['Horror', 'Komedi', 'Romantis', 'Action', 'Drama', 'Thriller'] as const;
export type Genre = (typeof GENRE)[number];
export type Tipe = 'film' | 'series';

export interface Review {
  id: number;
  judul: string;
  tipe: Tipe;
  genre: Genre;
  rating: number;
  ulasan: string;
  tanggal_nonton: string; // format yyyy-mm-dd
  poster: string;
}

export type ReviewInput = Omit<Review, 'id'>;

// Nama kelas Tailwind ditulis utuh supaya terdeteksi saat build
export const WARNA: Record<Genre, { chip: string; badge: string }> = {
  Horror: { chip: 'border-[#e04848] text-[#e04848]', badge: 'bg-[#e04848]' },
  Komedi: { chip: 'border-[#f0d048] text-[#f0d048]', badge: 'bg-[#f0d048]' },
  Romantis: { chip: 'border-[#e060c8] text-[#e060c8]', badge: 'bg-[#e060c8]' },
  Action: { chip: 'border-[#6c8ae8] text-[#6c8ae8]', badge: 'bg-[#6c8ae8]' },
  Drama: { chip: 'border-[#9be070] text-[#9be070]', badge: 'bg-[#9be070]' },
  Thriller: { chip: 'border-[#c02828] text-[#e05a5a]', badge: 'bg-[#c02828]' },
};