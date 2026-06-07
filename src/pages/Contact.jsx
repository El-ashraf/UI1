import { useEffect, useState } from 'react';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock,
  FaChevronDown,
} from '../lib/icons';
import '../styles/Contact.css';
import '../styles/Footer.css';
import ScrollReveal from '../components/ScrollReveal';

const CONTACT_ITEMS = [
  { Icon: FaEnvelope,     label: 'Email',        value: 'info@blackliteracycode.org' },
  { Icon: FaPhone,        label: 'Phone',        value: '+1 (647) 555-0192'          },
  { Icon: FaMapMarkerAlt, label: 'Location',     value: 'Toronto, Ontario, Canada'   },
  { Icon: FaClock,        label: 'Office Hours', value: 'Mon – Fri: 9am – 5pm EST'   },
];

const FAQS = [
  { q: 'How can I donate to Black Literacy Code?',   a: 'You can donate via our Donate page using credit card, PayPal, bank transfer, or cheque. Every contribution — large or small — makes a real difference.' },
  { q: 'How do I apply to a BLC program?',           a: 'Fill in the contact form with the subject "Program Application". Our team will send you the intake application and next steps within 3–5 business days.' },
  { q: 'How do I become a volunteer?',               a: 'Head to our Volunteer page to browse roles and submit an application. We welcome volunteers from all backgrounds and skill sets.' },
  { q: 'Is BLC a registered charity?',               a: 'Yes. Black Literacy Code is a registered Canadian nonprofit organization. All eligible donations may receive an official tax receipt.' },
  { q: 'How can my organization partner with BLC?',  a: 'We are always looking for community partners, sponsors, and collaborators. Reach out via the contact form or email us directly.' },
];

function SocialRow() {
  return (
    <div className="social-links">
      <a href="#" className="social-btn" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
      </a>
      <a href="#" className="social-btn" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
      <a href="#" className="social-btn" aria-label="Twitter/X">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
      </a>
      <a href="#" className="social-btn" aria-label="YouTube">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
      </a>
    </div>
  );
}

function ContactForm() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = true;
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = true;
    if (!form.subject.trim()) e.subject = true;
    if (!form.message.trim()) e.message = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: false }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false); setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1200);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="c-name">Full Name *</label>
        <input id="c-name" name="name" type="text" value={form.name}
          onChange={handleChange} placeholder="Your full name"
          className={errors.name ? 'invalid' : ''} />
      </div>
      <div className="form-group">
        <label htmlFor="c-email">Email *</label>
        <input id="c-email" name="email" type="email" value={form.email}
          onChange={handleChange} placeholder="your@email.com"
          className={errors.email ? 'invalid' : ''} />
      </div>
      <div className="form-group">
        <label htmlFor="c-subject">Subject *</label>
        <input id="c-subject" name="subject" type="text" value={form.subject}
          onChange={handleChange} placeholder="How can we help?"
          className={errors.subject ? 'invalid' : ''} />
      </div>
      <div className="form-group">
        <label htmlFor="c-msg">Message *</label>
        <textarea id="c-msg" name="message" rows={5} value={form.message}
          onChange={handleChange} placeholder="Tell us more…"
          className={errors.message ? 'invalid' : ''} />
      </div>
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? 'Sending…' : 'Send Message →'}
      </button>
      {submitted && (
        <div className="form-success" role="alert">
          Message sent! We'll be in touch within 2–3 business days.
        </div>
      )}
    </form>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        {q}
        <span className={`faq-chevron${open ? ' open' : ''}`}>
          <FaChevronDown />
        </span>
      </button>
      <div className={`faq-answer${open ? ' open' : ''}`}>{a}</div>
    </div>
  );
}

export default function Contact() {
  useEffect(() => { document.title = 'Contact Us | Black Literacy Code'; }, []);

  return (
    <div className="page-wrapper">
      {/* ═══ PAGE HERO ═══ */}
      <div className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <div>
              <div className="page-hero-eyebrow">Get in Touch</div>
              <h1 className="page-hero-title">
                Let's <span>Connect.</span>
              </h1>
              <p className="page-hero-subtitle">
                Questions, partnerships, program applications, or just a hello — we'd love to hear from you.
              </p>
            </div>
            <div className="page-hero-number" aria-hidden="true">✉</div>
          </div>
        </div>
        <div className="page-hero-slash" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
            <path d="M0,70 L0,30 Q360,-5 720,35 Q1080,65 1440,15 L1440,70 Z" fill="#FDF6F0" />
          </svg>
        </div>
      </div>

      {/* ═══ CONTACT ═══ */}
      <section className="contact-layout">
        <div className="container">
          <div className="contact-grid">
            <ScrollReveal className="contact-info-panel">
              <h2 className="contact-greeting">
                We're Here<br />to <em>Help.</em>
              </h2>
              <p className="contact-intro">
                Whether you're a prospective participant, donor, volunteer, or community partner — our team is ready and eager to connect with you.
              </p>
              <div className="contact-items">
                {CONTACT_ITEMS.map(({ Icon, label, value }) => (
                  <div key={label} className="contact-item">
                    <div className="c-icon-wrap"><Icon /></div>
                    <div>
                      <div className="c-label">{label}</div>
                      <div className="c-value">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <SocialRow />
            </ScrollReveal>

            <ScrollReveal delay={150} className="contact-form-panel">
              <h3 className="cf-title">Send Us a Message</h3>
              <p className="cf-sub">We'll respond within 2–3 business days.</p>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="faq-section">
        <div className="container">
          <span className="eyebrow center">Common Questions</span>
          <h2 className="display-heading center" style={{ fontStyle: 'italic', color: 'var(--clr-coral)', marginBottom: 0 }}>
            FAQ
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--clr-ink-light)', maxWidth: 500, margin: '12px auto 0' }}>
            Can't find what you're looking for? Send us a message above.
          </p>
          <div className="faq-grid">
            {FAQS.map(({ q, a }) => <FaqItem key={q} q={q} a={a} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
