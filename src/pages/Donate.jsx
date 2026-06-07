import { useEffect, useState, useRef } from 'react';
import {
  FaSeedling, FaTree, FaTrophy,
  FaCreditCard, FaPaypal, FaUniversity, FaEnvelope,
  FaBookOpen, FaPalette, FaBriefcase,
} from '../lib/icons';
import '../styles/Donate.css';
import ScrollReveal from '../components/ScrollReveal';
import heroImg      from '../assets/hero_image.jpg';

const AMOUNTS = ['$25', '$50', '$100', '$250', '$500'];

const TIERS = [
  {
    type: 'tier-basic',
    Icon: FaSeedling, name: 'Seed', amount: '$25', suffix: '/month',
    perks: ['Monthly impact report', 'Donor recognition', 'BLC e-newsletter'],
  },
  {
    type: 'tier-featured',
    Icon: FaTree, name: 'Champion', amount: '$100', suffix: '/month',
    perks: ['All Seed benefits', 'Quarterly community call', 'Name on donor wall', 'Exclusive updates'],
    badge: 'Most Popular',
  },
  {
    type: 'tier-patron',
    Icon: FaTrophy, name: 'Patron', amount: '$500', suffix: '/month',
    perks: ['All Champion benefits', 'Annual impact meeting', 'Logo on materials', 'VIP event access'],
  },
];

const BREAKDOWN = [
  { name: 'Literacy Programs',  pct: 40 },
  { name: 'Arts & Culture',     pct: 25 },
  { name: 'Career Development', pct: 25 },
  { name: 'Operations',         pct: 10 },
];

const PAYMENTS = [
  { Icon: FaCreditCard,  label: 'Credit / Debit Card', href: 'https://www.paypal.com' },
  { Icon: FaPaypal,      label: 'PayPal',               href: 'https://www.paypal.com' },
  { Icon: FaUniversity,  label: 'Bank Transfer',         href: '/contact'              },
  { Icon: FaEnvelope,    label: 'Cheque / Mail',         href: '/contact'              },
];

function AnimatedBar({ pct }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('animate'); obs.unobserve(el); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="bar-track">
      <div ref={ref} className="bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function QuickDonateForm() {
  const [selected, setSelected] = useState('$50');
  const [custom, setCustom]     = useState('');
  const [freq, setFreq]         = useState('Monthly');
  return (
    <div className="donate-quick-form">
      <span className="qf-label">Quick Donate</span>
      <h3 className="qf-title">Choose Your Gift</h3>
      <div className="amount-grid">
        {AMOUNTS.map(a => (
          <button key={a}
            className={`amount-btn${selected === a ? ' selected' : ''}`}
            onClick={() => { setSelected(a); setCustom(''); }}>
            {a}
          </button>
        ))}
        <button
          className={`amount-btn${selected === 'custom' ? ' selected' : ''}`}
          onClick={() => setSelected('custom')}>
          Custom
        </button>
      </div>
      {selected === 'custom' && (
        <div className="qf-custom">
          <input type="number" placeholder="Enter amount (CAD)" value={custom}
            onChange={e => setCustom(e.target.value)} min="1" />
        </div>
      )}
      <div className="qf-frequency">
        {['One-Time', 'Monthly', 'Annually'].map(f => (
          <button key={f}
            className={`freq-btn${freq === f ? ' selected' : ''}`}
            onClick={() => setFreq(f)}>
            {f}
          </button>
        ))}
      </div>
      <a
        href="https://www.paypal.com"
        target="_blank" rel="noopener noreferrer"
        className="btn btn-primary btn-full"
      >
        Donate {selected === 'custom' ? (custom ? `$${custom}` : '') : selected} {freq} &rarr;
      </a>
    </div>
  );
}

export default function Donate() {
  useEffect(() => { document.title = 'Donate | Black Literacy Code'; }, []);

  return (
    <div className="page-wrapper">
      {/* ═══ HERO ═══ */}
      <section className="donate-hero">
        <div className="donate-hero-bg">
          <img src={heroImg} alt="" aria-hidden="true" />
        </div>
        <div className="container">
          <div className="donate-hero-inner">
            <div>
              <span className="eyebrow light">Make a Difference</span>
              <h1 className="donate-hero-heading">
                Your Gift.<br /><em>Their Future.</em>
              </h1>
              <p className="donate-hero-text">
                Every dollar you give directly funds literacy programs, creative arts workshops,
                and career development opportunities for Black youth across Toronto.
              </p>
              <div className="donate-hero-actions">
                <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer"
                  className="btn btn-primary btn-lg">
                  Donate Now &rarr;
                </a>
                <a href="#tiers" className="btn btn-outline-white">View Giving Tiers</a>
              </div>
            </div>
            <QuickDonateForm />
          </div>
        </div>
        <div className="donate-hero-slash" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,80 L0,30 Q360,-10 720,40 Q1080,80 1440,20 L1440,80 Z" fill="#FDF6F0" />
          </svg>
        </div>
      </section>

      {/* ═══ IMPACT BREAKDOWN ═══ */}
      <section className="impact-breakdown">
        <div className="container">
          <div className="breakdown-grid">
            <ScrollReveal className="breakdown-visual">
              <span className="eyebrow">Transparency</span>
              <h2 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)',
                fontWeight: 900, fontStyle: 'italic', color: 'var(--clr-ink)',
                marginBottom: 32, letterSpacing: '-0.5px', lineHeight: 1.1,
              }}>
                Where Your Money Goes
              </h2>
              <div className="breakdown-bars">
                {BREAKDOWN.map(({ name, pct }) => (
                  <div key={name} className="bar-item">
                    <div className="bar-header">
                      <span className="bar-name">{name}</span>
                      <span className="bar-pct">{pct}%</span>
                    </div>
                    <AnimatedBar pct={pct} />
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150} className="breakdown-text">
              <h3>Fully Transparent,<br />Fully Accountable</h3>
              <p>We are committed to full transparency in how your generous contributions are used. Every dollar is tracked, audited, and directed to the programs that need it most.</p>
              <blockquote className="impact-quote">
                "We don't just accept donations — we make them count."
              </blockquote>
              <p>As a registered Canadian nonprofit, all eligible donations receive an official tax receipt. Your support is not just a gift — it's an investment in community.</p>
              <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer"
                className="btn btn-primary" style={{ marginTop: 12 }}>
                Donate Today &rarr;
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ GIVING TIERS ═══ */}
      <section className="tiers-section" id="tiers">
        <div className="container">
          <div className="tiers-header">
            <span className="eyebrow light">Choose Your Level</span>
            <h2 className="display-heading white">
              Giving <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Tiers</em>
            </h2>
          </div>
          <div className="tiers-grid">
            {TIERS.map(({ type, Icon, name, amount, suffix, perks, badge }, i) => (
              <ScrollReveal key={name} delay={i * 120}>
                <div className={`tier-card ${type}`}>
                  {badge && <span className="tier-popular">{badge}</span>}
                  <div className="tier-icon"><Icon size={28} /></div>
                  <div className="tier-name">{name}</div>
                  <div className="tier-amount">{amount}<span>{suffix}</span></div>
                  <ul className="tier-perks">
                    {perks.map(p => <li key={p}>{p}</li>)}
                  </ul>
                  <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer"
                    className={`btn btn-full ${type === 'tier-featured' ? 'btn-outline-white' : 'btn-primary'}`}>
                    Give {amount}/mo
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PAYMENT METHODS ═══ */}
      <section className="payment-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow center">How to Give</span>
          <h2 className="display-heading center">
            Payment <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Methods</em>
          </h2>
          <p style={{ color: 'var(--clr-ink-light)', maxWidth: 500, margin: '12px auto 48px' }}>
            Choose the way that works best for you
          </p>
          <div className="payment-grid">
            {PAYMENTS.map(({ Icon, label, href }) => (
              <a key={label} href={href}
                className="payment-pill"
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer">
                <span className="payment-pill-icon"><Icon size={22} /></span>
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
