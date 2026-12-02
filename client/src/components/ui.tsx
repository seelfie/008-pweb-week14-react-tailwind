import { useState } from 'react';

// Lebar isian bintang ke-i untuk nilai tertentu: penuh, setengah, atau kosong
const isi = (nilai: number, i: number) => (nilai >= i ? '100%' : nilai >= i - 0.5 ? '50%' : '0%');

export function Stars({ nilai }: { nilai: number }) {
  return (
    <span className="inline-flex" aria-label={`${nilai} dari 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative inline-block text-slate-400/50">
          ★
          <span className="absolute inset-0 overflow-hidden text-amber-500" style={{ width: isi(nilai, i) }}>
            ★
          </span>
        </span>
      ))}
    </span>
  );
}

// Klik separuh kiri bintang = setengah, separuh kanan = penuh
export function RatingInput({ nilai, onChange }: { nilai: number; onChange: (n: number) => void }) {
  return (
    <div className="flex text-4xl leading-none">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative inline-block text-slate-600">
          ★
          <span
            className="pointer-events-none absolute inset-0 overflow-hidden text-amber-300"
            style={{ width: isi(nilai, i) }}
          >
            ★
          </span>
          <button
            type="button"
            aria-label={`${i - 0.5} bintang`}
            onClick={() => onChange(i - 0.5)}
            className="absolute inset-y-0 left-0 w-1/2"
          />
          <button
            type="button"
            aria-label={`${i} bintang`}
            onClick={() => onChange(i)}
            className="absolute inset-y-0 right-0 w-1/2"
          />
        </span>
      ))}
    </div>
  );
}

// Kalau poster kosong atau gagal dimuat, tampil kotak navy polos
export function Poster({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [gagal, setGagal] = useState(false);
  return (
    <div className={`overflow-hidden rounded bg-navy2 shadow-md ${className}`}>
      {src && !gagal && (
        <img src={src} alt={alt} loading="lazy" onError={() => setGagal(true)} className="h-full w-full object-cover" />
      )}
    </div>
  );
}