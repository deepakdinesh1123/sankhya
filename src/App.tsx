import React, { useState } from 'react';
import {
  MessageCircle,
  Menu,
  X,
  Calendar,
  BookOpen,
  Users,
  Clock,
  Award,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Smartphone,
} from 'lucide-react';
import { SankhyaLogo } from './components/SankhyaLogo';
import { InteractiveAbacus } from './components/InteractiveAbacus';
import { VedicSpeedLab } from './components/VedicSpeedLab';
import { WhatsAppInquiry } from './components/WhatsAppInquiry';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from './config/academy';
import {
  ABACUS_LEVELS,
  VEDIC_LEVELS,
  WEEKEND_BATCHES,
  STUDENT_STORIES,
} from './data/curriculum';

export const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProgram, setActiveProgram] = useState<'abacus' | 'vedic'>('abacus');

  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${ACADEMY_CONFIG.fullName}, I would like to inquire about Saturday/Sunday classes for Abacus or Vedic Mathematics.`,
  );

  const levels = activeProgram === 'abacus' ? ABACUS_LEVELS : VEDIC_LEVELS;

  return (
    <div>
      {/* Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" aria-label="Sankhya Academy Home">
            <SankhyaLogo size={40} tone="dark" />
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#attention">Why Focus Matters</a>
            <a href="#programs">Programs &amp; Levels</a>
            <a href="#schedule">Weekend Schedule</a>
            <a href="#results">300+ Students</a>
            <a href="#inquiry">Inquiry</a>
          </nav>

          <div className="header-actions">
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ padding: '10px 16px', fontSize: '0.9rem' }}
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a
              className="drawer-link"
              href="#attention"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Focus Matters
            </a>
            <a
              className="drawer-link"
              href="#programs"
              onClick={() => setMobileMenuOpen(false)}
            >
              Programs &amp; Levels (Abacus &amp; Vedic Maths)
            </a>
            <a
              className="drawer-link"
              href="#schedule"
              onClick={() => setMobileMenuOpen(false)}
            >
              Saturday &amp; Sunday Schedule
            </a>
            <a
              className="drawer-link"
              href="#results"
              onClick={() => setMobileMenuOpen(false)}
            >
              Student Results (300+ Enrolled)
            </a>
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ marginTop: 6 }}
            >
              <MessageCircle size={17} />
              Inquire on WhatsApp ({ACADEMY_CONFIG.whatsappDisplay})
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                Weekend Academy · Saturdays &amp; Sundays
              </div>
              <h1 className="hero-title">
                Rebuild deep focus in an age of <em>short-form screens</em>.
              </h1>
              <p className="hero-subtitle">
                Short videos and endless scrolling train young minds to expect instant stimulation.
                At <strong>Sankhya</strong>, structured Abacus (ages 5–10) and Vedic Mathematics
                (12+ &amp; competitive exams) restore calm concentration while giving students a
                lasting edge in speed calculation.
              </p>

              <div className="hero-cta-row">
                <a
                  href="#inquiry"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  Inquire on WhatsApp
                </a>
                <a href="#programs" className="btn btn-secondary">
                  Explore Levels
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="hero-facts">
                <div>
                  <div className="fact-value">{ACADEMY_CONFIG.studentCount}</div>
                  <div className="fact-label">Active students &amp; course graduates</div>
                </div>
                <div>
                  <div className="fact-value">8 + 6</div>
                  <div className="fact-label">Structured Abacus &amp; Vedic levels</div>
                </div>
                <div>
                  <div className="fact-value">Sat &amp; Sun</div>
                  <div className="fact-label">Weekend-only classes, zero school clash</div>
                </div>
              </div>
            </div>

            <InteractiveAbacus />
          </div>
        </section>

        {/* Attention Span & Screen Time Section */}
        <section id="attention" className="section section-surface">
          <div className="container">
            <div className="eyebrow">The Real Challenge Parents Notice</div>
            <h2 className="section-title">
              More than fast maths — it is a workout for sustained attention
            </h2>
            <p className="section-lead">
              Parents rarely bring their children to us because they are weak at school. They come
              because 15-second reels and constant mobile notifications make it harder for kids to
              sit still, listen carefully, and finish a problem without rushing.
            </p>

            <div className="comparison-grid">
              <div className="compare-card">
                <span className="compare-badge badge-warn">
                  <Smartphone size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                  Passive Short-Form Screen Habit
                </span>
                <h3 style={{ fontSize: '1.35rem' }}>What endless scrolling does to focus</h3>
                <ul className="compare-list">
                  <li>
                    <AlertCircle size={18} color="#b84a27" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Fragmented attention:</strong> Constant swiping trains the brain to
                      abandon any task that takes more than 30 seconds.
                    </span>
                  </li>
                  <li>
                    <AlertCircle size={18} color="#b84a27" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Calculator &amp; finger dependence:</strong> Simple arithmetic slows
                      down schoolwork and causes avoidable exam anxiety.
                    </span>
                  </li>
                  <li>
                    <AlertCircle size={18} color="#b84a27" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Weak working memory:</strong> Students struggle to hold multi-step
                      instructions or mental numbers in their head.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="compare-card highlight">
                <span className="compare-badge badge-calm">
                  Structured Mental Training at Sankhya
                </span>
                <h3 style={{ fontSize: '1.35rem' }}>How Abacus &amp; Vedic Maths reverse it</h3>
                <ul className="compare-list">
                  <li>
                    <CheckCircle2 size={18} color="#1f4e46" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Active visualization:</strong> Holding mental bead positions or Vedic
                      patterns demands quiet, uninterrupted concentration.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} color="#1f4e46" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Listening &amp; recall discipline:</strong> Timed oral dictation
                      trains students to listen once and compute accurately.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} color="#1f4e46" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>
                      <strong>Competitive exam advantage:</strong> Faster mental calculation frees
                      up crucial minutes in Olympiads, NTSE, SSC, Banking, JEE &amp; CAT.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Programs & Levels Explorer */}
        <section id="programs" className="section">
          <div className="container">
            <div className="eyebrow">Structured Progression</div>
            <h2 className="section-title">Two clear tracks, built for each stage of growth</h2>
            <p className="section-lead">
              Young learners build foundational concentration and visual memory through the
              8-level Abacus track. Older students and competitive exam aspirants master rapid
              calculation techniques through the 6-level Vedic Mathematics track.
            </p>

            <div className="program-tabs" role="tablist" aria-label="Choose Academy Program">
              <button
                type="button"
                role="tab"
                aria-selected={activeProgram === 'abacus'}
                className={`program-tab ${activeProgram === 'abacus' ? 'active' : ''}`}
                onClick={() => setActiveProgram('abacus')}
              >
                <BookOpen size={17} />
                Abacus · 8 Levels (Ages 5–10)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeProgram === 'vedic'}
                className={`program-tab ${activeProgram === 'vedic' ? 'active' : ''}`}
                onClick={() => setActiveProgram('vedic')}
              >
                <Award size={17} />
                Vedic Mathematics · 6 Levels (12+ Years)
              </button>
            </div>

            <div className="program-meta-bar">
              {activeProgram === 'abacus' ? (
                <>
                  <div className="meta-pill">
                    <Users size={17} color="#b84a27" />
                    <span>
                      Age Group: <strong>5 to 10 years</strong>
                    </span>
                  </div>
                  <div className="meta-pill">
                    <BookOpen size={17} color="#1f4e46" />
                    <span>
                      Curriculum: <strong>8 Progressive Levels</strong> (Physical Soroban → Mental Anzan)
                    </span>
                  </div>
                  <div className="meta-pill">
                    <Calendar size={17} color="#b87e24" />
                    <span>
                      Schedule: <strong>Saturdays &amp; Sundays</strong>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="meta-pill">
                    <Users size={17} color="#b84a27" />
                    <span>
                      Age Group: <strong>12+ years, High School &amp; Competitive Aspirants</strong>
                    </span>
                  </div>
                  <div className="meta-pill">
                    <BookOpen size={17} color="#1f4e46" />
                    <span>
                      Curriculum: <strong>6 Intensive Levels</strong> (16 Sutras &amp; Exam Speed Drills)
                    </span>
                  </div>
                  <div className="meta-pill">
                    <Calendar size={17} color="#b87e24" />
                    <span>
                      Schedule: <strong>Saturdays &amp; Sundays</strong>
                    </span>
                  </div>
                </>
              )}
            </div>

            <div
              className={`levels-grid ${activeProgram === 'abacus' ? 'cols-4' : 'cols-3'}`}
            >
              {levels.map((item) => (
                <article key={`${activeProgram}-${item.level}`} className="level-card">
                  <div className="level-num">Level {item.level}</div>
                  <h3 className="level-title">{item.title}</h3>
                  <p className="level-desc">{item.focus}</p>
                  <div className="level-outcome">{item.outcome}</div>
                </article>
              ))}
            </div>

            <VedicSpeedLab />
          </div>
        </section>

        {/* Weekend Schedule */}
        <section id="schedule" className="section section-surface">
          <div className="container">
            <div className="eyebrow">Weekend-Only Routine</div>
            <h2 className="section-title">Saturdays &amp; Sundays — built for busy families</h2>
            <p className="section-lead">
              Weekdays are already full with school, homework, and tuition. Our weekend batches
              keep learning fresh, calm, and consistent, with just 15 minutes of short daily
              practice sheets at home.
            </p>

            <div className="schedule-grid">
              {WEEKEND_BATCHES.map((batch) => (
                <div key={batch.day} className="schedule-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <h3 style={{ fontSize: '1.35rem' }}>{batch.day}</h3>
                    <Clock size={19} color="#b84a27" />
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: 16 }}>
                    {batch.subtitle}
                  </p>
                  <div>
                    {batch.slots.map((slot) => (
                      <div key={`${batch.day}-${slot.time}`} className="schedule-slot">
                        <div>
                          <div style={{ fontWeight: 600 }}>{slot.program}</div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                            {slot.group}
                          </div>
                        </div>
                        <span className="slot-time">{slot.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof / 300+ Students & Exam Outcomes */}
        <section id="results" className="section">
          <div className="container">
            <div className="eyebrow">Proven Track Record · 300+ Students</div>
            <h2 className="section-title">
              Trusted by parents and competitive exam students
            </h2>
            <p className="section-lead">
              Over 300 students currently learn with us, and dozens of graduates have completed all
              8 Abacus or 6 Vedic Maths levels — carrying calmer focus and rapid calculation into
              school boards, Olympiads, and national entrance exams.
            </p>

            <div className="stories-grid">
              {STUDENT_STORIES.map((story) => (
                <article key={story.name} className="story-card">
                  <p className="story-quote">“{story.quote}”</p>
                  <div className="story-meta">
                    <div className="story-name">{story.name}</div>
                    <div className="story-role">{story.role}</div>
                    <span className="story-tag">{story.tag}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Inquiry Section */}
        <WhatsAppInquiry />
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <SankhyaLogo size={42} tone="light" />
              <p style={{ marginTop: 14, maxWidth: '38ch', fontSize: '0.92rem' }}>
                A weekend Abacus &amp; Vedic Mathematics academy helping young learners rebuild
                attention spans and empowering 12+ students for competitive exams.
              </p>
            </div>

            <div>
              <div className="footer-heading">Programs</div>
              <ul className="footer-links">
                <li>
                  <a
                    href="#programs"
                    onClick={() => setActiveProgram('abacus')}
                  >
                    Abacus · 8 Levels (Ages 5–10)
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    onClick={() => setActiveProgram('vedic')}
                  >
                    Vedic Maths · 6 Levels (12+ Years)
                  </a>
                </li>
                <li>
                  <a href="#schedule">Saturday &amp; Sunday Batches</a>
                </li>
                <li>
                  <a href="#results">300+ Students &amp; Exam Outcomes</a>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Admissions &amp; Inquiry</div>
              <ul className="footer-links">
                <li>
                  <a href={quickWhatsAppHref} target="_blank" rel="noopener noreferrer">
                    WhatsApp: {ACADEMY_CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>Class Days: Saturdays &amp; Sundays</li>
                <li>Free Weekend Assessment Available</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {ACADEMY_CONFIG.fullName}. All rights reserved.</span>
            <span>Web &amp; Mobile App Ready · Add to Home Screen</span>
          </div>
        </div>
      </footer>

      {/* Mobile App-Style Sticky Bottom Bar */}
      <nav className="mobile-app-bar" aria-label="Quick mobile navigation">
        <a href="#programs" className="mobile-bar-item">
          <BookOpen size={18} />
          <span>Levels</span>
        </a>
        <a href="#schedule" className="mobile-bar-item">
          <Calendar size={18} />
          <span>Sat &amp; Sun</span>
        </a>
        <a
          href={quickWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bar-item whatsapp-pill"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </a>
      </nav>
    </div>
  );
};

export default App;
