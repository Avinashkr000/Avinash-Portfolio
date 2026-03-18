import { useState } from 'react';
import useFadeIn from './useFadeIn';

const CATEGORIES = {
  Backend: [
    { icon: '☕', name: 'Java',          pct: 90, color: '' },
    { icon: '🍃', name: 'Spring Boot',   pct: 88, color: '' },
    { icon: '🔄', name: 'Hibernate/JPA', pct: 82, color: '' },
    { icon: '🧪', name: 'JUnit/Mockito', pct: 78, color: '' },
    { icon: '🟦', name: 'Go (Golang)',   pct: 70, color: '' },
    { icon: '📡', name: 'REST API',      pct: 92, color: '' },
  ],
  DevOps: [
    { icon: '🐳', name: 'Docker',        pct: 82, color: 'g' },
    { icon: '🔧', name: 'Jenkins CI/CD', pct: 78, color: 'g' },
    { icon: '☁',  name: 'AWS EC2 / S3', pct: 76, color: 'g' },
    { icon: '📊', name: 'SonarQube',     pct: 72, color: 'g' },
    { icon: '🐧', name: 'Linux / CLI',   pct: 80, color: 'g' },
    { icon: '🔁', name: 'Git / GitHub',  pct: 88, color: 'g' },
  ],
  Database: [
    { icon: '🗄', name: 'MySQL',          pct: 86, color: 'p' },
    { icon: '⚡', name: 'Redis',          pct: 78, color: 'p' },
    { icon: '🔍', name: 'Query Optim.',   pct: 74, color: 'p' },
    { icon: '📮', name: 'Postman',        pct: 90, color: 'p' },
  ],
  Frontend: [
    { icon: '⚛', name: 'React.js',       pct: 78, color: 'o' },
    { icon: '📜', name: 'JavaScript',     pct: 76, color: 'o' },
    { icon: '🤖', name: 'OpenAI API',     pct: 82, color: 'o' },
    { icon: '🧠', name: 'Prompt Eng.',    pct: 85, color: 'o' },
  ],
};

const INFRA = [
  {
    icon: '☁',
    title: 'AWS Cloud',
    sub: 'Production deployments',
    tags: ['EC2', 'S3', 'IAM', 'Security Groups', 'Elastic IP'],
  },
  {
    icon: '🐳',
    title: 'Containerisation',
    sub: 'Docker-first workflow',
    tags: ['Docker', 'Docker Compose', 'Image Optimisation', 'Port Mapping'],
  },
  {
    icon: '🔧',
    title: 'CI/CD Pipeline',
    sub: 'Jenkins + SonarQube',
    tags: ['Jenkins', 'SonarQube', 'Build Automation', 'Quality Gates'],
  },
  {
    icon: '⚡',
    title: 'Caching Layer',
    sub: 'Redis + query tuning',
    tags: ['Redis', 'TTL Strategy', 'Cache Invalidation', 'MySQL Indexing'],
  },
];

export default function Skills() {
  const [tab, setTab] = useState('Backend');
  const ref = useFadeIn();

  return (
    <section className="section" id="skills">
      <div className="container fade-in" ref={ref}>
        <div className="sec-label">// skills</div>
        <div className="sec-title">Technical arsenal.</div>

        <div className="skills-tabs">
          {Object.keys(CATEGORIES).map(k => (
            <button key={k} className={`stab${tab === k ? ' active' : ''}`} onClick={() => setTab(k)}>
              {k}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {CATEGORIES[tab].map(sk => (
            <div className="skill-card" key={sk.name}>
              <div className="sk-top">
                <span className="sk-icon">{sk.icon}</span>
                <span className="sk-name">{sk.name}</span>
              </div>
              <div className="sk-bar">
                <div className={`sk-fill${sk.color ? ' ' + sk.color : ''}`} style={{ width: `${sk.pct}%` }} />
              </div>
              <div className="sk-pct">{sk.pct}%</div>
            </div>
          ))}
        </div>

        {/* AWS / Infra highlight */}
        <div className="infra-grid">
          {INFRA.map(c => (
            <div className="infra-card" key={c.title}>
              <div className="infra-header">
                <div className="infra-icon">{c.icon}</div>
                <div>
                  <div className="infra-title">{c.title}</div>
                  <div className="infra-sub">{c.sub}</div>
                </div>
              </div>
              <div className="infra-tags">
                {c.tags.map(t => <span key={t} className="itag hi">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
