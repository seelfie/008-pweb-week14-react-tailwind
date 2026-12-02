import { useState, type FormEvent } from 'react';
import { GENRE, type Genre, type Review, type ReviewInput, type Tipe } from '../types';
import { RatingInput } from './ui';

const hariIni = () => new Date().toISOString().slice(0, 10);

const kosong = (): ReviewInput => ({
  judul: '',
  tipe: 'film',
  genre: 'Drama',
  rating: 0,
  ulasan: '',
  tanggal_nonton: hariIni(),
  poster: '',
});

const dari = (r: Review): ReviewInput => ({
  judul: r.judul,
  tipe: r.tipe,
  genre: r.genre,
  rating: r.rating,
  ulasan: r.ulasan,
  tanggal_nonton: r.tanggal_nonton.slice(0, 10),
  poster: r.poster,
});

const kolom = 'w-full rounded-xl border border-garis bg-navy px-3.5 py-2.5 text-slate-100 outline-none focus:border-btn';
const label = 'grid gap-1.5 text-sm text-[#fafafa]';

interface Props {
  awal: Review | null; // null = tambah baru, berisi data = ubah
  onSimpan: (data: ReviewInput) => Promise<void>;
  onTutup: () => void;
}

export default function ReviewForm({ awal, onSimpan, onTutup }: Props) {
  const [data, setData] = useState<ReviewInput>(awal ? dari(awal) : kosong());
  const [error, setError] = useState('');
  const [menyimpan, setMenyimpan] = useState(false);

  const ubah = <K extends keyof ReviewInput>(k: K, v: ReviewInput[K]) => setData((d) => ({ ...d, [k]: v }));

  async function kirim(e: FormEvent) {
    e.preventDefault();
    if (!data.judul.trim() || !data.ulasan.trim() || !data.rating) {
      setError('Judul, rating, dan ulasan wajib diisi.');
      return;
    }
    setError('');
    setMenyimpan(true);
    try {
      await onSimpan(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan data.');
      setMenyimpan(false);
    }
  }

  return (
    <form
      onSubmit={kirim}
      onClick={(e) => e.stopPropagation()}
      className="flex h-full w-full max-w-md flex-col gap-4 overflow-y-auto border-l border-garis bg-[#0f1636] p-6 sm:p-7"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{awal ? 'Edit Ulasan' : 'Tulis Ulasan'}</h2>
        <button
          type="button"
          onClick={onTutup}
          aria-label="Tutup"
          className="h-9 w-9 rounded-full border border-garis hover:border-btn hover:bg-btn/20"
        >
          ✕
        </button>
      </div>

      <label className={label}>
        Judul
        <input value={data.judul} maxLength={100} onChange={(e) => ubah('judul', e.target.value)} className={kolom} />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className={label}>
          Tipe
          <select value={data.tipe} onChange={(e) => ubah('tipe', e.target.value as Tipe)} className={kolom}>
            <option className="bg-navy">film</option>
            <option className="bg-navy">series</option>
          </select>
        </label>
        <label className={label}>
          Genre
          <select value={data.genre} onChange={(e) => ubah('genre', e.target.value as Genre)} className={kolom}>
            {GENRE.map((g) => (
              <option key={g} className="bg-navy">
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={label}>
        Rating
        <RatingInput nilai={data.rating} onChange={(n) => ubah('rating', n)} />
      </div>

      <label className={label}>
        Ulasan ({data.ulasan.length}/300)
        <textarea
          rows={4}
          maxLength={300}
          value={data.ulasan}
          onChange={(e) => ubah('ulasan', e.target.value)}
          className={kolom}
        />
      </label>

      <label className={label}>
        Tanggal nonton
        <input
          type="date"
          value={data.tanggal_nonton}
          onChange={(e) => ubah('tanggal_nonton', e.target.value)}
          className={kolom}
        />
      </label>

      <label className={label}>
        URL poster (opsional)
        <input
          type="url"
          placeholder="https://..."
          value={data.poster}
          onChange={(e) => ubah('poster', e.target.value)}
          className={kolom}
        />
      </label>

      <p role="alert" className="min-h-5 text-sm text-red-300">
        {error}
      </p>

      <div className="mt-auto flex justify-end gap-2.5">
        <button type="button" onClick={onTutup} className="rounded-full border border-btn px-6 py-3 hover:bg-btn/20">
          Batal
        </button>
        <button
          type="submit"
          disabled={menyimpan}
          className="rounded-full bg-btn px-7 py-3 font-semibold text-navy hover:bg-[#c8cdf7] disabled:opacity-60"
        >
          {menyimpan ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>
    </form>
  );
}