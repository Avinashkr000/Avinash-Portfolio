import useFadeIn from './useFadeIn';

const CARDS = [
  {
    icon: '⚙',
    title: 'Backend Systems Engineer',
    desc: 'Java + Spring Boot microservices, REST API design, Hibernate ORM, and JUnit/Mockito testing. Enterprise-scale systems with clean architecture.',
  },
  {
    icon: '☁',
    title: 'DevOps & Cloud (AWS)',
    desc: 'EC2, S3, Jenkins CI/CD pipelines, SonarQube quality gates, Docker containerisation. Shipping from code to production is part of my job.',
  },
  {
    icon: '⚡',
    title: 'Performance & Caching',
    desc: 'Redis caching for low-latency APIs, MySQL query optimisation, cursor-based pagination, and streaming exports for large datasets.',
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    desc: 'OpenAI API integration in Spring Boot services, prompt engineering, and LLM-based prototype development for healthcare and fintech domains.',
  },
];

export default function About() {
  const ref = useFadeIn();
  return (
    <section className="section" id="about">
      <div className="container fade-in" ref={ref}>
        <div className="sec-label">// about</div>
        <div className="sec-title">Engineer first, enthusiast second.</div>

        <div className="about-grid">
          <div>
            <p className="about-p">
              I'm Avinash Kumar — a backend-focused engineer currently working at{' '}
              <strong>RupeeLending</strong> (joined November 2025), building the loan-management
              infrastructure that powers short-term lending for Indian consumers.
            </p>
            <p className="about-p">
              Before that, I interned at <strong>Capgemini</strong>, where I deployed Spring Boot
              microservices on <strong>AWS EC2</strong>, built Jenkins CI/CD pipelines, integrated
              <strong> Redis caching</strong>, and shipped APIs tested by <strong>SonarQube</strong>{' '}
              and Postman. Real production environments — not sandboxes.
            </p>
            <p className="about-p">
              My B.Tech is in <strong>CSE (Data Science)</strong> from Technocrats Institute,
              Bhopal. Outside of work I solve DSA problems daily (<strong>220+ solved</strong>) and
              build AI-integrated backend prototypes using the OpenAI API.
            </p>
          </div>

          <div className="about-cards">
            {CARDS.map(c => (
              <div className="acard" key={c.title}>
                <div className="acard-top">
                  <div className="acard-icon">{c.icon}</div>
                  <div className="acard-title">{c.title}</div>
                </div>
                <div className="acard-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
