// Shown while a server-rendered page (the Overview) is being prepared.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="page-head">
        <div>
          <span className="skeleton" style={{ width: 180, height: 22 }} />
          <span className="skeleton" style={{ width: 240, marginTop: 8 }} />
        </div>
      </div>
      <div className="stats">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="card">
            <span className="skeleton" style={{ width: 48, height: 30 }} />
            <span className="skeleton" style={{ width: "70%", marginTop: 8 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
