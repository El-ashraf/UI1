import { useEffect } from 'react';
import { Link }       from 'react-router-dom';
import {
  FaBookOpen, FaPalette, FaBriefcase,
  FaCalendarAlt, FaFlag, FaMapMarkerAlt, FaUsers,
} from '../lib/icons';
import '../styles/Programs.css';
import ScrollReveal    from '../components/ScrollReveal';

const TIMELINE = [
  {
    week: 'Weeks 1–6',
    title: 'Employment & Skills Training',
    desc: 'Youth participate in in-class training focused on workplace readiness, communication, leadership, financial literacy, digital skills, and career exploration.',
    badge: 'Phase 1',
  },
  {
    week: 'Weeks 7–14',
    title: 'Paid Work Placement (QEO)',
    desc: 'Participants transition into paid work placements with local employers, working a minimum of 30 hours per week while receiving ongoing mentorship and support.',
    badge: 'Phase 2',
  },
  {
    week: 'Week 15',
    title: 'Program Wrap-Up & Graduation',
    desc: 'The intake concludes with evaluations, feedback sessions, and a graduation celebration recognizing participant achievements and growth.',
    badge: 'Phase 3',
  },
];

const ELIGIBILITY = [
  { Icon: FaCalendarAlt,  title: 'Age Requirement',   desc: 'Open to youth aged 15–30 who are not currently in full-time schooling.' },
  { Icon: FaFlag,          title: 'Residency',          desc: 'Must be a Canadian citizen, permanent resident, or convention refugee.' },
  { Icon: FaBriefcase,     title: 'Employment Status',  desc: 'Must not be employed full-time at time of intake — part-time is acceptable.' },
  { Icon: FaMapMarkerAlt,  title: 'Location',           desc: 'Must reside in or be able to commute to the Greater Toronto Area.' },
];

export default function Programs() {
  useEffect(() => { document.title = 'Programs | Black Literacy Code'; }, []);

  return (
    <div className="page-wrapper">
      {/* ═══ PAGE HERO ═══ */}
      <div className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <div>
              <div className="page-hero-eyebrow">Our Programs</div>
              <h1 className="page-hero-title">
                15 Weeks.<br /><span>One Future.</span>
              </h1>
              <p className="page-hero-subtitle">
                A structured 15-week journey from skills training to paid work placement —
                designed to launch careers and change lives.
              </p>
            </div>
            <div className="page-hero-number" aria-hidden="true">15</div>
          </div>
        </div>
        <div className="page-hero-slash" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
            <path d="M0,70 L0,30 Q360,-5 720,35 Q1080,65 1440,15 L1440,70 Z" fill="#FDF6F0" />
          </svg>
        </div>
      </div>

      {/* ═══ TIMELINE ═══ */}
      <section className="timeline-section">
        <div className="container">
          <span className="eyebrow center">How It Works</span>
          <h2 className="display-heading center" style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>
            The Journey
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--clr-ink-light)', maxWidth: 580, margin: '12px auto 0', lineHeight: 1.75 }}>
            Each intake runs for 15 structured weeks. Here's exactly what participants can expect.
          </p>
          <div className="timeline">
            {TIMELINE.map(({ week, title, desc, badge }, i) => (
              <ScrollReveal key={week} delay={i * 120}>
                <div className="timeline-item">
                  <span className="timeline-badge">{badge}</span>
                  <div className="timeline-week">{week}</div>
                  <h3 className="timeline-title">{title}</h3>
                  <p className="timeline-desc">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="timeline-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">Apply Now &rarr;</Link>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED — BENTO ═══ */}
      <section className="featured-section">
        <div className="container">
          <div className="featured-header">
            <span className="eyebrow light">Year-Round</span>
            <h2 className="display-heading white">
              Featured <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Programs</em>
            </h2>
          </div>
          <div className="bento-grid">
            <ScrollReveal className="bento-card primary">
              <div>
                <span className="bento-icon"><FaBookOpen /></span>
                <h3 className="bento-title">Literacy Development</h3>
                <p>Providing resources, workshops, and one-on-one mentorship to strengthen reading, writing, and critical thinking skills for youth aged 12–24. Programs run year-round.</p>
              </div>
              <Link to="/contact" className="bento-link">Apply to Program &rarr;</Link>
              <div className="bento-bg-text">READ</div>
            </ScrollReveal>
            <ScrollReveal delay={100} className="bento-card secondary">
              <span className="bento-icon"><FaPalette /></span>
              <h3 className="bento-title">Creative Arts</h3>
              <p>Fostering expression through visual arts, music, poetry, spoken word, and performance. Connecting Black artists with mentors.</p>
              <Link to="/contact" className="bento-link">Learn More &rarr;</Link>
              <div className="bento-bg-text">ART</div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="bento-card accent">
              <span className="bento-icon"><FaBriefcase /></span>
              <h3 className="bento-title">Career Development</h3>
              <p>Résumé coaching, interview prep, and real employer connections. Your first job starts here.</p>
              <Link to="/contact" className="bento-link">Get Started &rarr;</Link>
              <div className="bento-bg-text" style={{ color: 'rgba(0,0,0,0.06)' }}>WORK</div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ ELIGIBILITY ═══ */}
      <section className="eligibility-section">
        <div className="container">
          <span className="eyebrow center">Who Can Apply</span>
          <h2 className="display-heading center">
            Eligibility <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Requirements</em>
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--clr-ink-light)', maxWidth: 560, margin: '12px auto 0', lineHeight: 1.75 }}>
            Our programs are designed for youth who need a clear pathway to meaningful employment.
          </p>
          <div className="elig-grid">
            {ELIGIBILITY.map(({ Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 80}>
                <div className="elig-card">
                  <div className="elig-icon-wrap"><Icon /></div>
                  <div>
                    <div className="elig-title">{title}</div>
                    <p>{desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ APPLY STRIP ═══ */}
      <div className="apply-strip">
        <h2>Jump Start Your Career</h2>
        <p>Applications open every intake cycle. Contact us to find out when the next intake begins.</p>
        <Link to="/contact" className="btn btn-gold btn-lg">Apply Now &rarr;</Link>
      </div>
    </div>
  );
}
