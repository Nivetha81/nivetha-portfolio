export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <h2>{title}</h2>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
