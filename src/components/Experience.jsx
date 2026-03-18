import useFadeIn from './useFadeIn';

const EXPERIENCES = [
  {
    period: 'Nov 2025 — Present',
    role: 'Backend Engineer',
    company: 'RupeeLending',
    location: 'India (Short-Term Loan Fintech Platform)',
    active: true,
    bullets: [
      'Building <strong>Loan Management System (LMS)</strong> — multi-role workflows for Loan Officers, Heads, and Admins with strict permission isolation.',
      'Designed <strong>Collection & Authorization System</strong> — stateful payment verification pipeline with idempotency and audit trail.',
      'Implemented <strong>streaming CSV export</strong> using cursor-based MySQL pagination — flat memory usage on 100K+ row exports.',
      'Fixed production <strong>NULL handling bugs</strong> in GORM serialisation that caused silent data corruption.',
      'Resolved <strong>API contract mismatches</strong> between frontend and backend causing client-side parse failures.',
      'Built <strong>role-based middleware chains in Gin</strong> enforcing access control at every route boundary.',
    ],
    tags: ['Go', 'Gin', 'GORM', 'MySQL', 'REST API', 'JWT', 'React.js', 'Redis'],
  },
  {
    period: 'Jun 2024 — Aug 2024',
    role: 'Java Backend Intern',
    company: 'Capgemini',
    location: 'India (Enterprise Consulting)',
    active: false,
    bullets: [
      'Deployed <strong>Spring Boot microservices on AWS EC2</strong> — from containerisation to live production endpoints.',
      'Built <strong>Jenkins CI/CD pipelines</strong> with SonarQube quality gates, reducing manual deployment effort significantly.',
      'Integrated <strong>Redis caching</strong> into REST APIs — cut average response time on high-traffic endpoints.',
      'Used <strong>S3 for file storage</strong> (documents, exports) and IAM roles for secure service-to-service access.',
      'Wrote <strong>JUnit & Mockito test suites</strong> covering critical service and repository layers.',
      'Worked with <strong>Jira for sprint tracking</strong> and Postman for API contract verification.',
    ],
    tags: ['Java', 'Spring Boot', 'AWS EC2', 'AWS S3', 'Jenkins', 'Docker', 'Redis', 'SonarQube', 'JUnit', 'Mockito'],
  },
];

export default function Experience() {
  const ref = useFadeIn();
  return (
    <section className="section" id="experience">
      <div className="container fade-in" ref={ref}>
        <div className="sec-label">// experience</div>
        <div className="sec-title">Where I've shipped real code.</div>

        <div className="exp-timeline">
          {EXPERIENCES.map(exp => (
            <div className="exp-item" key={exp.company}>
              <div className={`exp-dot${exp.active ? ' active' : ''}`} />
              <div className="exp-period">{exp.period}</div>
              <div className="exp-role">{exp.role}</div>
              <div className="exp-co">{exp.company}</div>
              <div className="exp-loc">{exp.location}</div>
              <ul className="exp-bul">
                {exp.bullets.map((b, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: b }} />
                ))}
              </ul>
              <div className="exp-tags">
                {exp.tags.map(t => <span key={t} className="etag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
