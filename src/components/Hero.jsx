const STACK = [
  { label: 'Java',        hi: true },
  { label: 'Spring Boot', hi: true },
  { label: 'AWS EC2/S3',  hi: true },
  { label: 'Docker',      hi: true },
  { label: 'Jenkins',     hi: false },
  { label: 'Redis',       hi: false },
  { label: 'MySQL',       hi: false },
  { label: 'React',       hi: false },
  { label: 'Go',          hi: false },
  { label: 'OpenAI API',  hi: false },
];

const STATS = [
  { val: '4+',    lbl: 'Years Coding' },
  { val: '12+',    lbl: 'Projects Shipped' },
  { val: '250+',  lbl: 'DSA Solved' },
  { val: 'AWS, GCP',   lbl: 'Cloud Platform' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          Currently @ RupeeLending · Backend Engineer
        </div>

        <div className="hero-name">Avinash Kumar</div>
        <div className="hero-role">Golang Developer &amp; DevOps Basics</div>

        <p className="hero-desc">
          I build <strong>production-grade backend systems</strong> — microservices, REST APIs,
          CI/CD pipelines, and <strong>AWS-deployed infrastructure</strong>. Ex-Capgemini intern.
          Currently shipping loan-management features at{' '}
          <strong>RupeeLending</strong>, India's short-term loan platform.
        </p>

        <div className="hero-stats">
          {STATS.map(s => (
            <div className="hstat" key={s.lbl}>
              <span className="hstat-val">{s.val}</span>
              <span className="hstat-lbl">{s.lbl}</span>
            </div>
          ))}
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View Projects ↓</a>
          <a href="#contact" className="btn-ghost">Get in touch</a>
          <a
            href="https://github.com/Avinashkr000"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            GitHub ↗
          </a>
        </div>

        <div className="hero-stack">
          <span className="stack-label">Stack /</span>
          <div className="stack-chips">
            {STACK.map(s => (
              <span key={s.label} className={`chip${s.hi ? ' hi' : ''}`}>{s.label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
