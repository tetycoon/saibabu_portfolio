/** Mechanical odometer (from Peach Portfolio): each digit is a column of 0-9 (twice) that rolls into place.
    Roll it with rollOdometers(scope, timeline). */
import { gsap } from '../lib/motion'

export default function Odometer({ value }) {
  return (
    <span className="odo" aria-label={String(value)}>
      {String(value).split('').map((c, i) =>
        /\d/.test(c) ? (
          <span className="odo-win" key={i} aria-hidden="true">
            <span className="odo-col" data-d={c}>{[...Array(20)].map((_, k) => <span key={k}>{k % 10}</span>)}</span>
          </span>
        ) : <span key={i} aria-hidden="true">{c}</span>,
      )}
    </span>
  )
}

export function rollOdometers(cols, tl, at = 0.15) {
  cols.forEach((col, i) => {
    tl.fromTo(col, { yPercent: 0 }, { yPercent: -((10 + +col.dataset.d) / 20) * 100, duration: 2.2, ease: 'power4.out' }, at + i * 0.05)
  })
  return tl
}
export { gsap }
