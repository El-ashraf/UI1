import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaStar, FaCalendarCheck, FaHandshake, FaBookOpen,
  FaPalette, FaBriefcase,
} from '../lib/icons';
import '../styles/Home.css';
import ScrollReveal from '../components/ScrollReveal';
import heroImg  from '../assets/hero_image.jpg';
import aboutImg from '../assets/about_section.png';

/* ── Animated Counter ── */
function CounterNum({ target, suffix = '+' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(el);
      const isK = target >= 1000;
      const disp = isK ? target / 1000 : target;
      const dur = 1800, steps = 55;
      let cur = 0;
      const t = setInterval(() => {
        cur++;
        const p = 1 - Math.pow(1 - cur / steps, 3);
        const v = Math.round(p * disp);
        el.textContent = isK ? `${v}K${suffix}` : `${v}${suffix}`;
        if (cur >= steps) {
          clearInterval(t);
          el.textContent = isK ? `${disp}K${suffix}` : `${disp}${suffix}`;
        }
      }, dur / steps);
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

/* ── Marquee ── */
function Marquee() {
  const items = [
    'Empowering Youth', 'Celebrating Heritage', 'Elevating Voices',
    'Black Excellence', 'Art & Storytelling', 'Community First',
  ];
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  { Icon: FaStar,          target: 500,   label: 'Youth Supported'       },
  { Icon: FaCalendarCheck, target: 100,   label: 'Community Events'      },
  { Icon: FaHandshake,     target: 50,    label: 'Partner Organizations' },
  { Icon: FaBookOpen,      target: 10000, label: 'Books Distributed'     },
];

const PROGRAMS = [
  {
    num: '01', Icon: FaBookOpen, title: 'Literacy Development',
    desc: 'One-on-one and group sessions building critical reading, writing, and thinking skills for youth aged 12–24.',
  },
  {
    num: '02', Icon: FaPalette, title: 'Creative Arts',
    desc: 'Visual arts, music, spoken word, and performance — celebrating and elevating Black creative expression.',
  },
  {
    num: '03', Icon: FaBriefcase, title: 'Career Development',
    desc: 'Skills training, paid work placement, job coaching, and connections to employers committed to diversity.',
  },
];

export default function Home() {
  useEffect(() => { document.title = 'Black Literacy Code | Home'; }, []);

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="hero" aria-label="Hero">
        <div className="hero-bg">
          <img
            src={heroImg}
            alt="Diverse Black youth celebrating education and community"
            className="hero-img"
            onLoad={e => e.target.classList.add('loaded')}
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-label">
            <span className="hero-label-dot" />
            Black Literacy Code — Toronto, Canada
          </div>
          <h1 className="hero-heading">
            Supporting
            <span className="hero-heading-line2">Black Authors</span>
            <span className="hero-heading-outline">&amp; Creators</span>
          </h1>
          <p className="hero-sub">
            Challenging misconceptions, celebrating Black heritage, and empowering
            communities through art, education, and storytelling.
          </p>
          <div className="hero-actions">
            <Link to="/donate"    className="btn btn-primary btn-lg">Donate &rarr;</Link>
            <Link to="/volunteer" className="btn btn-outline-white">Volunteer</Link>
            <Link to="/programs"  className="btn btn-outline-white">Our Programs</Link>
          </div>
        </div>

        {/* Floating stat pills */}
        <div className="hero-stats">
          {[
            { num: '500+', txt: 'Youth\nSupported' },
            { num: '10K+', txt: 'Books\nDistributed' },
            { num: '100+', txt: 'Community\nEvents' },
          ].map(({ num, txt }) => (
            <div key={num} className="hero-stat-pill">
              <div className="hero-stat-num">{num}</div>
              <div className="hero-stat-txt" style={{ whiteSpace: 'pre-line' }}>{txt}</div>
            </div>
          ))}
        </div>

        <div className="hero-cut" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,80 L0,30 Q360,-10 720,40 Q1080,80 1440,20 L1440,80 Z" fill="#F46D52" />
          </svg>
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <Marquee />

      {/* ═══ STATS ═══ */}
      <section className="stats-section" aria-labelledby="stats-heading">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(({ Icon, target, label }, i) => (
              <ScrollReveal key={label} delay={i * 80} className="stat-item">
                <span className="stat-icon-large"><Icon /></span>
                <div className="stat-num"><CounterNum target={target} /></div>
                <div className="stat-label">{label}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT PREVIEW ═══ */}
      <section className="home-about" aria-labelledby="home-about-heading">
        <div className="container">
          <div className="home-about-grid">
            <ScrollReveal className="home-about-image-col from-left">
              <div className="home-about-img-wrap">
                <img src={aboutImg} alt="BLC community members" loading="lazy" />
              </div>
              <div className="home-about-card">
                <div className="home-about-card-num">2020</div>
                <div className="home-about-card-txt">Founded in Toronto, Canada</div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150} className="home-about-text from-right">
              <span className="eyebrow">Our Story</span>
              <h2 id="home-about-heading">
                A Movement Built on <em>Truth &amp; Culture</em>
              </h2>
              <p>
                Black Literacy Code is a Black-led nonprofit challenging misconceptions about
                Black history and culture. Through art and storytelling, we empower communities
                with accurate representation and education.
              </p>
              <p>
                We create spaces for Black creators to showcase their talent, celebrate heritage,
                and inspire lasting change in our communities.
              </p>
              <div className="home-about-actions">
                <Link to="/about"    className="btn btn-dark">Learn More &rarr;</Link>
                <Link to="/programs" className="btn btn-outline-coral">Our Programs</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED PROGRAMS ═══ */}
      <section className="home-programs" aria-labelledby="home-progs-heading">
        <div className="container">
          <div className="home-programs-header">
            <div>
              <span className="eyebrow light">What We Offer</span>
              <h2 id="home-progs-heading" className="display-heading white">
                Programs That <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Transform</em>
              </h2>
            </div>
            <Link to="/programs" className="btn btn-outline-white">View All &rarr;</Link>
          </div>

          <div className="programs-grid">
            {PROGRAMS.map(({ num, Icon, title, desc }, i) => (
              <ScrollReveal key={num} delay={i * 100}>
                <div className="prog-card">
                  <div className="prog-card-num">{num}</div>
                  <div className="prog-card-icon"><Icon /></div>
                  <h3 className="prog-card-title">{title}</h3>
                  <p>{desc}</p>
                  <Link to="/programs" className="prog-card-link">Explore &rarr;</Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DONATE BANNER ═══ */}
      <section className="donate-banner" aria-labelledby="donate-banner-heading">
        <div className="donate-banner-bg">
          <img src={heroImg} alt="" aria-hidden="true" loading="lazy" />
          <div className="donate-banner-overlay" />
        </div>
        <div className="container">
          <ScrollReveal className="donate-banner-content">
            <span className="eyebrow light">Make a Difference</span>
            <h2 id="donate-banner-heading" className="donate-banner-heading">
              Your Donation,<br />
              <em>Their Future.</em>
            </h2>
            <p className="donate-banner-text">
              Every dollar transforms lives and creates opportunities for the next generation of
              Black leaders, artists, and changemakers. Join us on this mission.
            </p>
            <div className="donate-banner-actions">
              <Link to="/donate"    className="btn btn-primary btn-lg">Donate Now &rarr;</Link>
              <Link to="/volunteer" className="btn btn-outline-white">Volunteer</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
