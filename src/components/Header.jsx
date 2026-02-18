export default function Header({ title, subtitle }) {
  return (
    <header style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      {subtitle ? (
        <p style={{ margin: "6px 0 0", opacity: 0.8 }}>{subtitle}</p>
      ) : null}
    </header>
  );
}   