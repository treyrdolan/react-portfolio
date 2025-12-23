export default function Gallery() {
  return (
    <section className="stack">
      <h1>Gallery</h1>
      <p>Add screenshots, design work, music-related visuals, or case study images here.</p>
      <div className="grid">
        {[1,2,3,4,5,6].map((n) => (
          <div key={n} className="card" style={{ height: 140 }}>
            <p style={{ opacity: 0.7 }}>Gallery item {n}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
