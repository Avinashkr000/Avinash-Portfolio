import useFadeIn from './useFadeIn';

const LINKS = [
  { icon: '✉', name: 'Email',    val: 'ak749299.ak@gmail.com',         href: 'mailto:ak749299.ak@gmail.com' },
  { icon: '💼', name: 'LinkedIn', val: 'linkedin.com/in/avinash-java-backend', href: 'https://www.linkedin.com/in/avinash-java-backend/', ext: true },
  { icon: '⌥',  name: 'GitHub',  val: 'github.com/Avinashkr000',        href: 'https://github.com/Avinashkr000', ext: true },
  { icon: '📱', name: 'Phone',   val: '+91 9546057503',                  href: 'tel:+919546057503' },
];

export default function Contact() {
  const ref = useFadeIn();
  return (
    <section className="section" id="contact">
      <div className="container fade-in" ref={ref}>
        <div className="sec-label">// contact</div>

        <div className="contact-grid">
          <div>
            <div className="contact-head">Let's build something real.</div>
            <div className="divider" />
            <p className="contact-sub">
              I'm open to backend engineering roles, DevOps positions, and fintech or AI-heavy
              projects. Currently at RupeeLending but always open to discussing impactful
              opportunities. No generic CRUD projects.
            </p>
            <div className="avail">
              <span className="avail-dot" />
              Open to backend / DevOps roles
            </div>
          </div>

          <div className="contact-links">
            {LINKS.map(l => (
              <a
                key={l.name}
                href={l.href}
                className="clink"
                target={l.ext ? '_blank' : undefined}
                rel={l.ext ? 'noopener noreferrer' : undefined}
              >
                <div className="cl-left">
                  <div className="cl-icon">{l.icon}</div>
                  <div>
                    <div className="cl-name">{l.name}</div>
                    <div className="cl-val">{l.val}</div>
                  </div>
                </div>
                <span className="cl-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
