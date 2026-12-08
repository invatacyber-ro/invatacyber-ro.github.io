import type { CSSProperties, ReactNode } from 'react';

// Banda care curge incet de la stanga la dreapta, in bucla.
// Lista e randata de doua ori (a doua copie e doar vizuala), iar pista se
// muta cu exact latimea unei copii, deci bucla nu are nicio saritura.
// Se opreste la hover / focus; fara animatii (prefers-reduced-motion) devine
// o lista cu scroll orizontal.
export default function Marquee<T>({
  items,
  renderItem,
  label,
  secondsPerItem = 9,
  minItems = 8,
}: {
  items: T[];
  /** `clone` = copie decorativa: fara focus de la tastatura. */
  renderItem: (item: T, clone: boolean, key: string) => ReactNode;
  label: string;
  secondsPerItem?: number;
  /** Cu putine intrari, lista se repeta pana umple si ecranele late. */
  minItems?: number;
}) {
  const repeats = Math.max(1, Math.ceil(minItems / items.length));
  const row = (copy: number) =>
    Array.from({ length: repeats }, (_, r) =>
      items.map((item, i) => renderItem(item, copy > 0 || r > 0, `${copy}-${r}-${i}`))
    );

  return (
    // Banda sta in aceeasi coloana ca restul paginii, nu pe toata latimea ecranului.
    <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
      <div
        className="marquee"
        style={
          {
            '--marquee-duration': `${items.length * repeats * secondsPerItem}s`,
          } as CSSProperties
        }
      >
        <div className="marquee-track">
          <ul aria-label={label} className="marquee-group">
            {row(0)}
          </ul>
          <ul aria-hidden="true" className="marquee-group">
            {row(1)}
          </ul>
        </div>
      </div>
    </div>
  );
}
