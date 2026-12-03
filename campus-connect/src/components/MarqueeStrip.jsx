/**
 * MarqueeStrip
 * Scrolling neo-brutalist ticker tape with campus keywords.
 * Tweak scroll speed via `--marquee-speed` in src/index.css.
 */
const KEYWORDS = [
  'CAMPUS EVENTS',
  '★',
  'STUDENT CLUBS',
  '★',
  'TECH TALKS',
  '★',
  'CULTURAL NIGHTS',
  '★',
  'SPORTS TOURNAMENTS',
  '★',
  'PLACEMENT PREDICTOR',
  '★',
];

export default function MarqueeStrip() {
  return (
    <div className='marquee-wrap' aria-hidden='true'>
      <div className='marquee-track'>
        {[...KEYWORDS, ...KEYWORDS].map((item, idx) => (
          <span key={idx} className='marquee-item'>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
