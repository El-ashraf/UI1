import { useEffect, useState } from 'react';
import {
  FaBookOpen, FaPalette, FaBriefcase, FaCamera,
  FaTools, FaBullhorn, FaHandshake,
  FaGraduationCap, FaCertificate, FaStar,
  FaGlassCheers, FaLightbulb, FaHeart,
} from '../lib/icons';
import '../styles/Volunteer.css';
import ScrollReveal   from '../components/ScrollReveal';
import volunteerImg   from '../assets/volunteer_section.png';

const ROLES = [
  { Icon: FaBookOpen,  title: 'Literacy Coach',    desc: 'Work one-on-one or in small groups to build reading and writing skills in youth aged 12–24.' },
  { Icon: FaPalette,   title: 'Arts Mentor',        desc: 'Guide aspiring Black artists in visual arts, music, poetry, or performance.' },
  { Icon: FaBriefcase, title: 'Career Advisor',     desc: 'Help youth navigate job applications, résumé writing, interview prep, and career planning.' },
  { Icon: FaCamera,    title: 'Media & Comms',      desc: 'Support our social media, photography, videography, or content creation efforts.' },
  { Icon: FaTools,     title: 'Event Coordinator',  desc: 'Help plan and run community events, workshops, and cultural celebrations.' },
  { Icon: FaBullhorn,  title: 'Community Outreach', desc: 'Connect BLC with new community members, partners, and organizations who share our mission.' },
];

const BENEFITS = [
  { Icon: FaGraduationCap, text: 'Mentorship & leadership opportunities' },
  { Icon: FaCertificate,   text: 'Certificate of volunteer service'       },
  { Icon: FaStar,          text: 'Professional development workshops'      },
  { Icon: FaGlassCheers,   text: 'Community events & cultural celebrations'},
  { Icon: FaLightbulb,     text: 'Skills development & training'           },
  { Icon: FaHeart,         text: 'Make a lasting impact in your community' },
];

function VolunteerForm() {
  const [form, setForm]   = useState({ name: '', email: '', role: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = true;
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = true;
    if (!form.role)           e.role    = true;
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
      setForm({ name: '', email: '', role: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1200);
  };

  return (
    <form className="vform" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="vol-name">Full Name *</label>
          <input id="vol-name" name="name" type="text" value={form.name}
            onChange={handleChange} placeholder="Your full name"
            className={errors.name ? 'invalid' : ''} />
        </div>
        <div className="form-group">
          <label htmlFor="vol-email">Email Address *</label>
          <input id="vol-email" name="email" type="email" value={form.email}
            onChange={handleChange} placeholder="your@email.com"
            className={errors.email ? 'invalid' : ''} />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="vol-role">Volunteer Role *</label>
        <select id="vol-role" name="role" value={form.role}
          onChange={handleChange} className={errors.role ? 'invalid' : ''}>
          <option value="">Select a role…</option>
          <option>Literacy Coach</option>
          <option>Arts Mentor</option>
          <option>Career Advisor</option>
          <option>Media &amp; Comms</option>
          <option>Event Coordinator</option>
          <option>Community Outreach</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="vol-message">Why do you want to volunteer? *</label>
        <textarea id="vol-message" name="message" rows={4} value={form.message}
          onChange={handleChange} placeholder="Tell us a little about yourself and your motivation…"
          className={errors.message ? 'invalid' : ''} />
      </div>
      <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
        {loading ? 'Submitting…' : 'Submit Application →'}
      </button>
      {submitted && (
        <div className="form-success" role="alert">
          Application received! We'll be in touch within 3–5 business days.
        </div>
      )}
    </form>
  );
}

export default function Volunteer() {
  useEffect(() => { document.title = 'Volunteer | Black Literacy Code'; }, []);

  return (
    <div className="page-wrapper">
      {/* ═══ PAGE HERO ═══ */}
      <div className="page-hero">
        <div className="container">
          <div className="volunteer-hero-content">
            <div>
              <div className="page-hero-eyebrow">Join Our Team</div>
              <h1 className="page-hero-title">
                Be the<br /><span>Change.</span>
              </h1>
              <p className="page-hero-subtitle">
                Join a passionate community of change-makers helping to shape the future of
                Black education and creativity across Toronto.
              </p>
            </div>
            <div className="vol-big-num" aria-hidden="true">50+</div>
          </div>
        </div>
        <div className="page-hero-slash" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
            <path d="M0,70 L0,30 Q360,-5 720,35 Q1080,65 1440,15 L1440,70 Z" fill="#FDF6F0" />
          </svg>
        </div>
      </div>

      {/* ═══ INTRO / SPLIT ═══ */}
      <section className="volunteer-intro">
        <div className="container">
          <div className="volunteer-split">
            <ScrollReveal className="vol-img-frame">
              <div className="vol-img-main">
                <img src={volunteerImg} alt="BLC volunteer making an impact" loading="lazy" />
              </div>
              <div className="vol-badge">
                <span className="vol-badge-num">200+</span>
                <span className="vol-badge-txt">Volunteers<br />Served</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150} className="vol-text-col">
              <span className="eyebrow">Why Volunteer?</span>
              <h2>Make <em>Real</em> Impact</h2>
              <p>As a BLC volunteer, you'll be directly contributing to the lives of Black youth and community members. Whether you spend one hour or twenty hours per week, your time creates real, measurable change.</p>
              <p>We welcome volunteers from all walks of life — educators, artists, professionals, parents, students, and retirees. What matters most is your commitment to our community.</p>
              <div className="vol-benefits">
                {BENEFITS.map(({ Icon, text }) => (
                  <div key={text} className="vol-benefit">
                    <span className="vol-benefit-icon"><Icon /></span>
                    {text}
                  </div>
                ))}
              </div>
              <a href="#vol-form" className="btn btn-primary">Apply to Volunteer &rarr;</a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ ROLES ═══ */}
      <section className="roles-section">
        <div className="container">
          <div className="roles-header">
            <span className="eyebrow light">How to Help</span>
            <h2 className="display-heading white">
              Volunteer <em style={{ fontStyle: 'italic', color: 'var(--clr-coral)' }}>Roles</em>
            </h2>
          </div>
          <div className="roles-grid">
            {ROLES.map(({ Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 70}>
                <div className="role-card">
                  <div className="role-icon"><Icon /></div>
                  <h3 className="role-title">{title}</h3>
                  <p>{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FORM ═══ */}
      <section className="volunteer-form-section" id="vol-form">
        <div className="container">
          <div className="vol-form-layout">
            <ScrollReveal className="vol-form-info">
              <span className="eyebrow">Apply Today</span>
              <h3>Join Our Growing Team of Changemakers</h3>
              <p>Fill in the form and we'll be in touch within 3–5 business days to discuss your interests and how best to place you.</p>
              <div className="vol-info-stats">
                <div className="vol-info-stat">
                  <span className="vis-num">200+</span>
                  <span className="vis-txt">Volunteers have joined since 2020</span>
                </div>
                <div className="vol-info-stat">
                  <span className="vis-num">6</span>
                  <span className="vis-txt">Volunteer roles to choose from</span>
                </div>
                <div className="vol-info-stat">
                  <span className="vis-num">500+</span>
                  <span className="vis-txt">Youth lives touched through volunteerism</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} className="vol-form-box">
              <VolunteerForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
