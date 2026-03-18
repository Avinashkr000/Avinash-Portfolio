import { useEffect, useRef } from 'react';

const PROJECTS = [
  {
    num: '01 · Fintech Backend',
    name: 'Loan Management System (LMS)',
    tagline: 'Multi-role loan processing platform powering real financial workflows at RupeeLending.',
    badge: '⚡ Production',
    problem: 'Loan workflows require <strong>strict role segregation</strong> — Loan Officers, Heads, and Admins operate on the same data with entirely different permissions, approval stages, and visibility. A single permission leak is a compliance failure.',
    solution: 'Built a <strong>role-based access system in Go/Gin</strong> with middleware-enforced route guards. Each role has its own loan state machine — LO submits, Head reviews, Admin finalises. JWT-based auth gates every endpoint.',
    impact: '⚡ Strict role isolation across 3 actor types. Zero cross-role data leakage. Eliminated manual status tracking — approval turnaround dropped significantly on production loan applications.',
    tech: ['Go', 'Gin', 'GORM', 'MySQL', 'JWT', 'Role-Based Auth', 'REST API', 'React.js'],
    link: null,
    featured: true,
  },
  {
    num: '02 · Payment Systems',
    name: 'Collection & Authorization System',
    tagline: 'Stateful payment verification pipeline with idempotency and full audit trail.',
    badge: '⚡ Production',
    problem: 'Payment collection flows must be <strong>idempotent, verifiable, and auditable</strong>. Any race condition or double-collection is a compliance risk with direct financial impact.',
    solution: 'Designed a <strong>stateful authorization pipeline</strong> — each payment moves through defined states (pending → verified → authorized → settled) with database-level locks and idempotency keys.',
    impact: '⚡ Zero duplicate collections in production. Concurrent requests handled safely. Full audit log for every payment state transition — critical for fintech compliance.',
    tech: ['Go', 'Gin', 'GORM', 'MySQL', 'Idempotency', 'State Machine', 'REST API'],
    link: null,
    featured: true,
  },
  {
    num: '03 · AI + Healthcare',
    name: 'AI Symptom Checker',
    tagline: 'OpenAI-powered health assistant with Redis caching and Spring Boot backend.',
    badge: null,
    problem: 'Healthcare apps need <strong>low-latency AI responses</strong> while avoiding unnecessary OpenAI API calls that add cost and latency.',
    solution: 'Integrated <strong>OpenAI GPT API into a Spring Boot service</strong> with Redis caching for repeated symptom patterns. Added prompt engineering layer for structured medical guidance output.',
    impact: '⚡ Redis cache reduces API calls for common queries. Structured JSON responses consumed cleanly by the React frontend. Full CI/CD pipeline via Jenkins.',
    tech: ['Spring Boot', 'OpenAI API', 'Redis', 'MySQL', 'Jenkins', 'Docker', 'React.js'],
    link: 'https://github.com/Avinashkr000/health-symptom-checker',
    featured: false,
  },
  {
    num: '04 · Enterprise Backend',
    name: 'Inventory Management System',
    tagline: 'JWT-secured enterprise inventory system deployed on AWS EC2 with Docker.',
    badge: null,
    problem: 'Enterprise inventory needs <strong>role-based access, real-time updates, and a clean API surface</strong> that other services can consume reliably.',
    solution: 'Built with <strong>Spring Boot + JWT authentication</strong>, role-based access control, Swagger API docs, and Docker containerisation. Deployed on AWS EC2 with S3 for file storage.',
    impact: '⚡ Full RBAC across product, order, and user domains. Swagger docs adopted by frontend team immediately. AWS deployment with Docker — zero-downtime updates.',
    tech: ['Spring Boot', 'JWT', 'MySQL', 'AWS EC2', 'AWS S3', 'Docker', 'Swagger'],
    link: 'https://github.com/Avinashkr000/InventoryManagementSystem',
    featured: false,
  },
  {
    num: '05 · Performance Engineering',
    name: 'Streaming CSV Export Engine',
    tagline: 'Cursor-based DB streaming — constant memory regardless of export size.',
    badge: null,
    problem: 'Exporting 100K+ rows by loading everything into memory causes <strong>OOM crashes and response timeouts</strong>. A naive approach works at 1K rows and dies in production.',
    solution: 'Implemented <strong>cursor-based MySQL pagination</strong> combined with Go\'s streaming HTTP writer. Data fetched in fixed chunks, serialised row-by-row, and streamed directly — memory stays flat.',
    impact: '⚡ Constant memory regardless of dataset size. Exports that previously timed out now stream reliably. First byte sent immediately — no full-query wait.',
    tech: ['Go', 'MySQL', 'GORM', 'Cursor Pagination', 'HTTP Streaming', 'CSV Encoding'],
    link: null,
    featured: false,
  },
  {
    num: '06 · Caching + Performance',
    name: 'URL Shortener Service',
    tagline: 'High-throughput URL service with Redis, analytics, and Docker containerisation.',
    badge: null,
    problem: 'URL shorteners must handle <strong>high read traffic with sub-millisecond lookups</strong> while tracking analytics per short link.',
    solution: 'Spring Boot service with <strong>Redis as a hot-path cache</strong> for resolved URLs. PostgreSQL for persistence and analytics. Docker containerised and deployed on AWS.',
    impact: '⚡ Redis cache handles the hot read path with sub-ms lookups. Analytics dashboard tracks clicks per link. Docker image deploys cleanly to EC2 in under 2 minutes.',
    tech: ['Spring Boot', 'Redis', 'PostgreSQL', 'Docker', 'AWS', 'Analytics'],
    link: 'https://github.com/Avinashkr000/UrlShortener',
    featured: false,
  },
];

function ProjectCard({ project, delay }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add('visible'), delay); obs.unobserve(el); }
    }, { threshold: 0.07 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div className={`project-card fade-in${project.featured ? ' feat' : ''}`} ref={ref}>
      <div className="proj-header">
        <div className="proj-meta">
          <div className="proj-num">{project.num}</div>
          <div className="proj-name">{project.name}</div>
          <div className="proj-tagline">{project.tagline}</div>
        </div>
        {project.badge && <div className="proj-badge">{project.badge}</div>}
      </div>

      <div className="proj-body">
        <div className="proj-cols">
          <div className="pblock">
            <h4>Problem</h4>
            <p dangerouslySetInnerHTML={{ __html: project.problem }} />
          </div>
          <div className="pblock">
            <h4>Solution</h4>
            <p dangerouslySetInnerHTML={{ __html: project.solution }} />
          </div>
        </div>

        <div className="proj-impact">
          <p>{project.impact}</p>
        </div>

        <div className="proj-footer">
          <div className="proj-tech">
            {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="proj-link">
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="sec-label">// projects</div>
        <div className="sec-title">Systems I've actually shipped.</div>
        <div className="projects-list">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} delay={i * 55} />
          ))}
        </div>
      </div>
    </section>
  );
}
