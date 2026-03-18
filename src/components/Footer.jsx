export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">
          <span className="br">&lt;</span>AK<span className="br">/&gt;</span>
        </span>
        <span className="footer-copy">
          Avinash Kumar · Backend & DevOps Engineer · © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
