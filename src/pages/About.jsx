import { useEffect } from 'react';
import { Link }      from 'react-router-dom';
import {
  FaBookOpen, FaHandshake, FaFistRaised, FaPalette,
  FaGlobe, FaLightbulb, FaGraduationCap, FaQuoteLeft,
  FaAsterisk,
} from '../lib/icons';
import '../styles/About.css';
import ScrollReveal   from '../components/ScrollReveal';
import aboutImg       from '../assets/about_section.png';
import t1             from '../assets/testimonial1.png';
import t2             from '../assets/testimonial2.png';
import t3             from '../assets/testimonial3.png';

const TESTIMONIALS = [
  { img: t1, name: 'Aisha Johnson',     role: 'Program Graduate, 2023',    quote: 'BLC gave me the tools and confidence to share my story. The literacy program changed my life completely. I now publish my own writing and mentor other youth.' },
  { img: t2, name: 'Marcus Williams',   role: 'Career Program Participant', quote: 'The career development program helped me land my first real job. The mentorship I received from BLC volunteers was invaluable and genuinely life-changing.' },
  { img: t3, name: 'Dr. Nkechi Okafor', role: 'Educator & Volunteer',       quote: "As a volunteer with BLC, I've seen the incredible transformation these programs bring. This organization truly walks the talk when it comes to community empowerment." },
];

const VALUES = [
  { Icon: FaGraduationCap, title: 'Education',      desc: 'Knowledge is power. Quality education changes lives and communities forever.' },
  { Icon: FaHandshake,     title: 'Community',      desc: 'Building strong, resilient connections through shared experiences and trust.' },
  { Icon: FaFistRaised,    title: 'Empowerment',    desc: 'Equipping people with tools, skills, and confidence to shape their own futures.' },
  { Icon: FaPalette,       title: 'Creativity',     desc: 'Art and storytelling are at the heart of culture — we celebrate them always.' },
  { Icon: FaGlobe,         title: 'Representation', desc: 'Accurate depiction of people of colour in all media and education is essential.' },
  { Icon: FaLightbulb,     title: 'Innovation',     desc: 'We embrace fresh approaches to serve our community better every year.' },
];

export default function About() {
  useEffect(() => { document.title = 'About Us | Black Literacy Code'; }, []);

  return (
    <div className="page-wrapper">
      {/* ═══ PAGE HERO ═══ */}
      <div className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <div>
              <div className="page-hero-eyebrow">Black Literacy Code</div>
              <h1 className="page-hero-title">
                Our <span>Story</span>
              </h1>
              <p className="page-hero-subtitle">
                A Black-led nonprofit challenging misconceptions and celebrating Black heritage
                through art, education, and community since 2020.
              </p>
            </div>
            <div className="page-hero-number" aria-hidden="true">2020</div>
          </div>
        </div>
        <div className="page-hero-slash" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
            <path d="M0,70 L0,30 Q360,-5 720,35 Q1080,65 1440,15 L1440,70 Z" fill="#FDF6F0" />
          </svg>
        </div>
      </div>

      {/* ═══ INTRO — Editorial split ═══ */}
      <section className="about-intro">
        <div className="container">
          <div className="about-intro-grid">
            <ScrollReveal className="about-intro-left">
              <blockquote className="about-pull-quote">
                "We don't just tell stories.<br />
                We <em>reclaim</em> them."
              </blockquote>
              <Link to="/volunteer" className="btn btn-primary">Volunteer With Us &rarr;</Link>
            </ScrollReveal>

            <ScrollReveal delay={150} className="about-intro-right">
              <span className="eyebrow">Who We Are</span>
              <p>
                Black Literacy Code (BLC) is a Black-led nonprofit founded in 2020 to challenge
                misconceptions about Black history and culture. Through art and storytelling, we
                empower communities with accurate representation and education.
              </p>
              <p>
                We create spaces for Black creators to showcase their talent, celebrate heritage,
                and inspire change. Our programming reaches youth and adults across the GTA,
                providing transformative experiences that shift perspectives and build futures.
              </p>
              <p>
                With a growing network of volunteers, partners, and program graduates, BLC is
                building a movement — one story at a time.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ PHOTO MOSAIC ═══ */}
      <section className="about-mosaic">
        <div className="container">
          <div className="about-mosaic-grid">
            <ScrollReveal className="about-img-main">
              <img src={aboutImg} alt="BLC community gathering" loading="lazy" />
            </ScrollReveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <ScrollReveal delay={100} className="about-mosaic-text">
                <h2 className="mosaic-heading">
                  Building <em>Futures</em> Through Literacy
                </h2>
                <p>Every program we run, every book we distribute, every youth we mentor — it all adds up to a community that knows its history, celebrates its culture, and owns its narrative.</p>
                <Link to="/programs" className="btn btn-primary">View Programs &rarr;</Link>
              </ScrollReveal>
              <ScrollReveal delay={200} className="about-year-badge">
                <div className="year-num">2020</div>
                <div className="year-label">Est. in Toronto</div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MISSION & VISION ═══ */}
      <section className="mv-section">
        <div className="container">
          <span className="eyebrow center">What Drives Us</span>
          <h2 className="display-heading center" style={{ marginBottom: 0 }}>
            Mission &amp; Vision
          </h2>
          <div className="mv-grid-2">
            <ScrollReveal className="mv-card-large mission-card">
              <div className="mv-card-bg-num">M</div>
              <div className="mv-label">Our Mission</div>
              <h3 className="mv-title-lg">REACH. EMPOWER. EQUIP.</h3>
              <p>Our mission is to REACH, EMPOWER, and EQUIP our communities with accurate information about various Black Countries, their History &amp; their Culture.</p>
            </ScrollReveal>
            <ScrollReveal delay={150} className="mv-card-large vision-card">
              <div className="mv-card-bg-num">V</div>
              <div className="mv-label">Our Vision</div>
              <h3 className="mv-title-lg">Inclusion. Accuracy. Community.</h3>
              <p>We aim to promote inclusion, accurate depiction of people of colour, and to build stronger and well-informed communities across Canada and beyond.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ VALUES ═══ */}
      <section className="values-section">
        <div className="container">
          <div className="values-header">
            <span className="eyebrow light">What Guides Us</span>
            <h2 className="display-heading white">Core Values</h2>
          </div>
          <div className="values-grid">
            {VALUES.map(({ Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 60}>
                <div className="value-card">
                  <span className="value-icon"><Icon /></span>
                  <h3 className="value-title">{title}</h3>
                  <p>{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="testimonials-section">
        <div className="container">
          <span className="eyebrow center">Community Voices</span>
          <h2 className="display-heading center" style={{ marginBottom: 0 }}>
            What People Say
          </h2>
          <div className="testimonials-grid">
            {TESTIMONIALS.map(({ img, name, role, quote }, i) => (
              <ScrollReveal key={name} delay={i * 100}>
                <div className="testimonial-card">
                  <span className="tc-quote-icon"><FaQuoteLeft /></span>
                  <p className="tc-text">{quote}</p>
                  <div className="tc-author">
                    <img src={img} alt={name} className="tc-img" loading="lazy" />
                    <div>
                      <div className="tc-name">{name}</div>
                      <div className="tc-role">{role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <div className="about-cta-strip">
        <h2>Ready to Write the Next Chapter?</h2>
        <p>Join our community and help us build a future worth reading about.</p>
        <div className="about-cta-btns">
          <Link to="/donate"    className="btn btn-outline-white btn-lg">Donate Today &rarr;</Link>
          <Link to="/volunteer" className="btn btn-dark">Volunteer</Link>
        </div>
      </div>
    </div>
  );
}
