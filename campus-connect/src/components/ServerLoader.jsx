/**
 * ServerLoader
 * Animated 2D loader for free-tier backend cold starts (30-60s).
 */
export default function ServerLoader({
  message = 'Waking up the server, please wait...',
}) {
  return (
    <div className='state-card' role='status' aria-live='polite'>
      <div className='amber-spinner' aria-hidden='true' />
      <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>{message}</h2>
      <p className='muted' style={{ margin: 0 }}>
        Free-tier services may take 30–60 seconds on the first request.
      </p>
    </div>
  );
}
