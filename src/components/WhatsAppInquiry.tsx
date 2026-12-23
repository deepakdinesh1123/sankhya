import React, { useState } from 'react';
import { MessageCircle, Calendar, CheckCircle2 } from 'lucide-react';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

export const WhatsAppInquiry: React.FC = () => {
  const [parentName, setParentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [program, setProgram] = useState<'Abacus (Ages 5–10 · 8 Levels)' | 'Vedic Maths (12+ · 6 Levels)'>(
    'Abacus (Ages 5–10 · 8 Levels)',
  );
  const [preferredDay, setPreferredDay] = useState<'Saturday' | 'Sunday' | 'Either Saturday or Sunday'>(
    'Either Saturday or Sunday',
  );
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${ACADEMY_CONFIG.fullName}, I would like to inquire about weekend classes.`,
      parentName.trim() ? `Name: ${parentName.trim()}` : null,
      studentAge.trim() ? `Student Age: ${studentAge.trim()} years` : null,
      `Program: ${program}`,
      `Preferred Weekend Day: ${preferredDay}`,
      note.trim() ? `Goal / Question: ${note.trim()}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="inquiry" className="section section-dark">
      <div className="container">
        <div className="inquiry-grid">
          <div>
            <div className="eyebrow eyebrow-light">Direct WhatsApp Inquiry</div>
            <h2 className="section-title">Book a free weekend assessment class</h2>
            <p className="section-lead">
              Talk directly with our faculty on WhatsApp — no call centers, no automated spam. We
              help place your child (or yourself for 12+ Vedic Maths) in the right Saturday or
              Sunday batch.
            </p>

            <div
              style={{
                marginTop: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                color: 'var(--ink-on-dark-muted)',
                fontSize: '0.95rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={18} color="#e6b96e" />
                <span>Small weekend batches so every student gets individual attention</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Calendar size={18} color="#e6b96e" />
                <span>Classes strictly on Saturdays &amp; Sundays — zero weekday school clash</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MessageCircle size={18} color="#e6b96e" />
                <span>
                  WhatsApp Desk:{' '}
                  <strong style={{ color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                    {ACADEMY_CONFIG.whatsappDisplay}
                  </strong>
                </span>
              </div>
            </div>

            <div style={{ marginTop: 26 }}>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${ACADEMY_CONFIG.fullName}, I would like details about your Saturday/Sunday Abacus & Vedic Maths batches.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Chat Directly on WhatsApp
              </a>
            </div>
          </div>

          <div className="inquiry-form-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Quick Inquiry Builder</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: 20 }}>
              Fill in a few details and we will open WhatsApp with your message ready to send.
            </p>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div>
                  <label className="field-label" htmlFor="inq-name">
                    Parent / Student Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Priya Sharma"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="inq-age">
                    Student Age
                  </label>
                  <input
                    id="inq-age"
                    type="number"
                    min={5}
                    max={45}
                    className="field-input"
                    placeholder="e.g. 8 or 15"
                    value={studentAge}
                    onChange={(e) => setStudentAge(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="inq-program">
                  Program of Interest
                </label>
                <select
                  id="inq-program"
                  className="field-select"
                  value={program}
                  onChange={(e) =>
                    setProgram(
                      e.target.value as
                        | 'Abacus (Ages 5–10 · 8 Levels)'
                        | 'Vedic Maths (12+ · 6 Levels)',
                    )
                  }
                >
                  <option value="Abacus (Ages 5–10 · 8 Levels)">
                    Abacus — Ages 5–10 (8 Levels)
                  </option>
                  <option value="Vedic Maths (12+ · 6 Levels)">
                    Vedic Mathematics — Ages 12+ &amp; Competitive Exams (6 Levels)
                  </option>
                </select>
              </div>

              <div>
                <label className="field-label" htmlFor="inq-day">
                  Preferred Weekend Day
                </label>
                <select
                  id="inq-day"
                  className="field-select"
                  value={preferredDay}
                  onChange={(e) =>
                    setPreferredDay(
                      e.target.value as 'Saturday' | 'Sunday' | 'Either Saturday or Sunday',
                    )
                  }
                >
                  <option value="Either Saturday or Sunday">Either Saturday or Sunday</option>
                  <option value="Saturday">Saturday Batch</option>
                  <option value="Sunday">Sunday Batch</option>
                </select>
              </div>

              <div>
                <label className="field-label" htmlFor="inq-note">
                  Goal or Exam Preparing For (Optional)
                </label>
                <input
                  id="inq-note"
                  type="text"
                  className="field-input"
                  placeholder="e.g. Better focus, school maths, Olympiad, SSC, JEE..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-whatsapp" style={{ width: '100%' }}>
                <MessageCircle size={18} />
                Send Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
