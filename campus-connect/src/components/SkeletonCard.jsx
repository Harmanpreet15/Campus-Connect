/**
 * SkeletonCard
 * Shimmering placeholder card shown while waiting for Render cold-start responses.
 */
export default function SkeletonCard() {
  return (
    <div className='card' aria-hidden='true'>
      <div className='skeleton' style={{ height: 22, width: 78, borderRadius: 999, marginBottom: 16 }} />
      <div className='skeleton' style={{ height: 26, width: '82%', marginBottom: 10 }} />
      <div className='skeleton' style={{ height: 16, width: '58%', marginBottom: 18 }} />
      <div className='skeleton' style={{ height: 6, width: '100%', borderRadius: 999, marginBottom: 22 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div className='skeleton' style={{ height: 38, width: 112, borderRadius: 999 }} />
        <div className='skeleton' style={{ height: 16, width: 64 }} />
      </div>
    </div>
  );
}
