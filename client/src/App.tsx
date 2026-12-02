import { useCallback, useEffect, useMemo, useState } from 'react';
import { createReview, deleteReview, getReviews, updateReview } from './api';
import ReviewForm from './components/ReviewForm';
import { Poster, Stars } from './components/ui';
import { GENRE, WARNA, type Genre, type Review, type ReviewInput, type Tipe } from './types';

type Urut = 'terbaru' | 'rating' | 'judul';

const tgl = (s: string) => s.slice(0, 10).split('-').reverse().join('/');
const judulSide = 'mb-3 mt-7 text-[24px] font-bold leading-[normal] text-[#c9cde6]';
const badge = 'rounded-full px-2.5 py-0.5 text-[11px] font-medium text-navy';

export default function App() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState('');
  const [tipe, setTipe] = useState<'' | Tipe>('');
  const [genre, setGenre] = useState<'' | Genre>('');
  const [q, setQ] = useState('');
  const [urut, setUrut] = useState<Urut | ''>('');
  const [detail, setDetail] = useState<Review | null>(null);
  const [form, setForm] = useState<{ edit: Review | null } | null>(null);
  const [toast, setToast] = useState<{ pesan: string; error: boolean } | null>(null);

  const tampilToast = useCallback((pesan: string, error = false) => {
    setToast({ pesan, error });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Selalu ambil ulang dari server, jadi yang tampil sama dengan isi Neon
  const muat = useCallback(async () => {
    try {
      setReviews(await getReviews());
      setGalat('');
    } catch (e) {
      setGalat(e instanceof Error ? e.message : 'Gagal memuat data.');
    } finally {
      setMemuat(false);
    }
  }, []);

  useEffect(() => {
    void muat();
  }, [muat]);

  useEffect(() => {
    const tutup = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetail(null);
        setForm(null);
      }
    };
    window.addEventListener('keydown', tutup);
    return () => window.removeEventListener('keydown', tutup);
  }, []);

  // Error dilempar ke ReviewForm, yang menampilkannya di bawah form
  async function simpan(data: ReviewInput) {
    const edit = form?.edit ?? null;
    if (edit) await updateReview(edit.id, data);
    else await createReview(data);
    setForm(null);
    await muat();
    tampilToast(edit ? 'Perubahan tersimpan' : 'Review ditambahkan');
  }

  async function hapus(r: Review) {
    if (!window.confirm(`Hapus "${r.judul}"?`)) return;
    try {
      await deleteReview(r.id);
      setDetail(null);
      await muat();
      tampilToast('Review dihapus');
    } catch (e) {
      tampilToast(e instanceof Error ? e.message : 'Gagal menghapus data.', true);
    }
  }

  const tampil = useMemo(() => {
    const pembanding: Record<Urut, (a: Review, b: Review) => number> = {
      terbaru: (a, b) => b.tanggal_nonton.localeCompare(a.tanggal_nonton),
      rating: (a, b) => b.rating - a.rating,
      judul: (a, b) => a.judul.localeCompare(b.judul),
    };
    const cari = q.trim().toLowerCase();
    return reviews
      .filter((r) => (!tipe || r.tipe === tipe) && (!genre || r.genre === genre) && r.judul.toLowerCase().includes(cari))
      .sort(pembanding[urut || 'terbaru']);
  }, [reviews, tipe, genre, q, urut]);

  const film = reviews.filter((r) => r.tipe === 'film').length;
  const series = reviews.filter((r) => r.tipe === 'series').length;
  const rata = reviews.length ? (reviews.reduce((t, r) => t + r.rating, 0) / reviews.length).toFixed(1) : '-';

  return (
    <div className="min-h-screen md:grid md:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <aside
        className="flex flex-col border-b border-garis bg-[#080d24] bg-cover px-6 py-7 md:sticky md:top-0 md:min-h-screen md:border-b-0 md:border-r"
        style={{ backgroundImage: "url('/images/bg-sidebar.png')" }}
      >
        <h1 className="mb-2.5 flex items-center gap-2.5 whitespace-nowrap text-[28px] font-bold">
          <img src="/images/icon-movie.png" alt="" width={40} height={40} />
          My Watchlist
        </h1>

        <h2 className={judulSide}>Ringkasan</h2>
        <div className="pola-bintang rounded-[10px] bg-kartu px-[18px] py-3.5 text-navy opacity-80 [&>p]:my-2">
          <p>✮ Total film: <b>{film}</b></p>
          <p>✮ Total series: <b>{series}</b></p>
          <p>✮ Rata-rata: <b>{rata}</b></p>
        </div>

        <h2 className={judulSide}>Tipe</h2>
        <div className="overflow-hidden rounded-r-lg border border-l-[6px] border-garis border-l-[#969dbd]">
          {([['', 'Semua'], ['film', 'Film'], ['series', 'Series']] as const).map(([v, nama]) => (
            <button
              key={nama}
              onClick={() => setTipe(v)}
              className={`block w-full px-5 py-3 text-left ${
                tipe === v ? 'bg-[#cfd3f0] font-medium text-navy' : 'text-[#fafafa] hover:bg-white/5'
              }`}
            >
              {nama}
            </button>
          ))}
        </div>

        <h2 className={judulSide}>Genre</h2>
        <div className="flex flex-wrap gap-2.5">
          {GENRE.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(genre === g ? '' : g)}
              className={`rounded-full border-2 px-5 py-2 font-poppins ${
                genre === g ? `${WARNA[g].badge} border-transparent text-navy` : WARNA[g].chip
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <p className="mt-auto pt-10 text-center font-poppins text-[14px] italic">Made your own watchlist &lt;3</p>
      </aside>

      {/* Konten */}
      <div className="min-w-0 bg-cover bg-fixed" style={{ backgroundImage: "url('/images/bg-konten.png')" }}>
        <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-garis bg-navy/75 px-4 py-4 md:px-7">
          <label className="flex h-[50px] min-w-0 flex-1 basis-full items-center gap-3 rounded-full border border-garis bg-navy2/35 px-5 hover:border-[#bcc2f2] sm:basis-0">
            <img src="/images/icon-search.png" alt="" width={24} height={24} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari judul film atau series..."
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#fafafa]"
            />
          </label>

          <div className="relative">
            <img className="pointer-events-none absolute left-5 top-[15px]" src="/images/icon-sort.png" alt="" width={20} height={20} />
            <select
              value={urut}
              onChange={(e) => setUrut(e.target.value as Urut)}
              aria-label="Urutkan"
              className="h-[50px] appearance-none rounded-full border border-garis bg-navy2/35 pl-14 pr-12 text-slate-100"
            >
              <option value="" hidden>Urut Berdasarkan</option>
              <option value="terbaru" className="bg-navy">Terbaru ditonton</option>
              <option value="rating" className="bg-navy">Rating tertinggi</option>
              <option value="judul" className="bg-navy">Judul A-Z</option>
            </select>
            <span className="pointer-events-none absolute right-5 top-[19px] h-2 w-2 rotate-45 border-b-2 border-r-2 border-slate-100" />
          </div>

          <button
            onClick={() => setForm({ edit: null })}
            className="inline-flex h-[50px] items-center gap-2.5 whitespace-nowrap rounded-full bg-btn px-7 font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-[#c8cdf7]"
          >
            <img src="/images/icon-comment-add.png" alt="" width={20} height={20} />
            Tulis Ulasan
          </button>
        </header>

        {galat && (
          <div role="alert" className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/50 bg-red-950/70 p-4 text-sm md:mx-7">
            <span>{galat}</span>
            <button
              onClick={() => {
                setMemuat(true);
                void muat();
              }}
              className="rounded-full border border-red-300 px-4 py-1.5 hover:bg-red-300/20"
            >
              Coba lagi
            </button>
          </div>
        )}

        {memuat && <p className="p-7 text-[#fafafa]">Memuat data...</p>}
        {!memuat && !galat && tampil.length === 0 && (
          <p className="p-10 text-center text-[#fafafa]">
            {reviews.length ? 'Tidak ada yang cocok dengan filter ini.' : 'Yahh belum ada review yang kamu buat :(. Klik “Tulis Ulasan” untuk menambahkan review.'}
          </p>
        )}

        <main className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-10 p-4 md:px-[25px] md:py-7">
          {tampil.map((r) => (
            <article
              key={r.id}
              role="button"
              tabIndex={0}
              onClick={() => setDetail(r)}
              onKeyDown={(e) => e.key === 'Enter' && setDetail(r)}
              className="flex h-full max-h-[550px] cursor-pointer flex-col overflow-hidden rounded-xl bg-kartu/90 p-[27px] font-poppins text-navy transition hover:-translate-y-1"
            >
              <Poster src={r.poster} alt={`Poster ${r.judul}`} className="aspect-[9/10]" />
              <div className="mt-3.5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-semibold leading-tight">{r.judul}</h3>
                  <span className={`${badge} bg-amber-300 capitalize`}>{r.tipe}</span>
                  <span className={`${badge} ${WARNA[r.genre]?.badge ?? 'bg-slate-300'}`}>{r.genre}</span>
                </div>
                <p className="my-1.5 line-clamp-2 text-sm leading-relaxed">{r.ulasan}</p>
                <div className="mt-auto flex w-full items-center justify-between pt-3 text-xs">
                  <span className="flex items-center gap-1 text-base">
                    <Stars nilai={r.rating} /> <b className="text-[13px] font-semibold">{r.rating}/5</b>
                  </span>
                  <span className="whitespace-nowrap text-[13px]">{tgl(r.tanggal_nonton)}</span>
                </div>
              </div>
            </article>
          ))}
        </main>
      </div>

      {/* Detail */}
      {detail && (
        <div className="fixed inset-0 z-20 flex items-center justify-center overflow-y-auto bg-[#060a1c]/80 p-4" onClick={() => setDetail(null)}>
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="pola-bintang relative grid w-full max-w-3xl gap-6 rounded-2xl bg-kartu p-6 font-poppins text-navy sm:grid-cols-[240px_1fr]"
          >
            <button
              aria-label="Tutup"
              onClick={() => setDetail(null)}
              className="absolute right-3.5 top-3.5 h-9 w-9 rounded-full border border-navy transition hover:rotate-90 hover:border-btn hover:bg-btn"
            >
              ✕
            </button>
            <Poster src={detail.poster} alt={`Poster ${detail.judul}`} className="aspect-[9/10] self-start border-4 border-navy2" />
            <div>
              <h2 className="pr-10 text-2xl font-semibold">{detail.judul}</h2>
              <div className="my-2 flex gap-2">
                <span className={`${badge} bg-amber-300 capitalize`}>{detail.tipe}</span>
                <span className={`${badge} ${WARNA[detail.genre]?.badge ?? 'bg-slate-300'}`}>{detail.genre}</span>
              </div>
              <p className="flex items-center gap-1 text-lg">
                <Stars nilai={detail.rating} /> <span className="text-sm">{detail.rating}/5</span>
              </p>
              <p className="my-3 whitespace-pre-line text-sm leading-7">{detail.ulasan}</p>
              <p className="text-xs text-[#4a5282]">Ditonton {tgl(detail.tanggal_nonton)}</p>
              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => {
                    setForm({ edit: detail });
                    setDetail(null);
                  }}
                  className="rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-slate-100 hover:bg-[#1d2550]"
                >
                  Edit
                </button>
                <button onClick={() => void hapus(detail)} className="rounded-full border border-navy px-6 py-2.5 text-sm hover:bg-navy/10">
                  Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Form tambah / ubah */}
      {form && (
        <div className="fixed inset-0 z-20 flex justify-end bg-[#060a1c]/80" onClick={() => setForm(null)}>
          <ReviewForm key={form.edit?.id ?? 'baru'} awal={form.edit} onSimpan={simpan} onTutup={() => setForm(null)} />
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full px-6 py-3 font-medium text-navy ${
            toast.error ? 'bg-red-300' : 'bg-btn'
          }`}
        >
          {toast.pesan}
        </div>
      )}
    </div>
  );
}