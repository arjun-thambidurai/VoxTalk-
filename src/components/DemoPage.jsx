import { useRef, useState } from 'react';
import {
  DEMO_CALL_RANGES,
  DEMO_FAQS,
  DEMO_INDUSTRIES,
  DEMO_NEXT_STEPS,
} from '../data/siteData';
import { FaqsSection } from './FaqsSection';
import { FieldErrorPill, shakeFieldElement } from './FieldValidation';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  phone: '',
  callsPerWeek: 'Under 50',
  industry: 'Dental and medical',
  notes: '',
};

const REQUIRED_MESSAGES = {
  firstName: 'Enter your first name.',
  lastName: 'Enter your last name.',
  email: 'Enter your email address.',
  company: 'Enter your company name.',
  callsPerWeek: 'Choose a call volume range.',
  industry: 'Choose an industry.',
};

export function DemoPage({ onNavigate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [triggers, setTriggers] = useState({});
  const fieldRefs = useRef({});
  const inputRefs = useRef({});

  const setFieldRef = (field) => (el) => {
    fieldRefs.current[field] = el;
  };
  const setInputRef = (field) => (el) => {
    inputRefs.current[field] = el;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const nextTriggers = { ...triggers };
    let firstInvalidField = null;

    for (const field of ['firstName', 'lastName', 'email', 'company', 'callsPerWeek', 'industry']) {
      const value = (form[field] || '').trim();
      const inputEl = inputRefs.current[field];
      let msg = '';

      if (!value || inputEl?.validity.valueMissing) {
        msg = REQUIRED_MESSAGES[field];
      } else if (
        field === 'email' &&
        (inputEl?.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      ) {
        msg = 'Enter a valid email address.';
      }

      if (msg) {
        nextErrors[field] = msg;
        nextTriggers[field] = (nextTriggers[field] || 0) + 1;
        shakeFieldElement(fieldRefs.current[field]);
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    if (firstInvalidField) {
      setErrors({ [firstInvalidField]: nextErrors[firstInvalidField] });
      setTriggers((prev) => ({
        ...prev,
        [firstInvalidField]: (prev[firstInvalidField] || 0) + 1,
      }));
      inputRefs.current[firstInvalidField]?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="dt-demo-page" data-framer-name="Demo page">
      {/* Section 1: Demo Hero */}
      <section className="dt-split-section dt-demo-hero" data-framer-name="Hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Book a demo</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-demo-title-block">
              <h1 className="dt-display-xl">
                <span>Hear it answer</span>
                <br />
                <span className="dt-text-dim">your own calls.</span>
              </h1>
              <p className="dt-demo-intro">
                Thirty minutes with our team. We set up an agent for your business live, then you
                call it yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Your demo form + sidebar */}
      <section id="your-demo" className="dt-split-section dt-demo-section" data-framer-name="Your demo">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Your demo</p>
          </div>
          <div className="dt-split-right dt-demo-right">
            <div className="dt-demo-split">
              {submitted ? (
                <div className="dt-demo-confirmation" role="status" aria-live="polite">
                  <div className="dt-demo-confirm-badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4.5 10.5L8.2 14L15.5 6.5"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h2 className="dt-demo-confirm-title">Demo request received.</h2>
                  <p className="dt-demo-confirm-body">
                    Thanks{form.firstName ? `, ${form.firstName}` : ''}! Our team will reach out to{' '}
                    <strong>{form.email || 'your email'}</strong> within one working day to set up
                    your live CallAnswerDesk agent for {form.company || 'your business'}.
                  </p>
                  <div className="dt-demo-confirm-actions">
                    <button
                      type="button"
                      className="dt-cta-pill dt-cta-dark"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                    >
                      Submit another request
                    </button>
                    <a
                      href="/"
                      className="dt-demo-back-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/');
                      }}
                    >
                      Back to home
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  className="dt-demo-form"
                  onSubmit={handleSubmit}
                  noValidate
                  data-framer-name="Demo form"
                >
                  <div className="dt-demo-row">
                    <label ref={setFieldRef('firstName')} className="dt-demo-field" data-slot="field">
                      <span className="dt-demo-label">First name</span>
                      <input
                        ref={setInputRef('firstName')}
                        type="text"
                        name="first_name"
                        required
                        aria-invalid={errors.firstName ? 'true' : undefined}
                        aria-describedby={errors.firstName ? 'demo-err-firstName' : undefined}
                        placeholder="Sam"
                        value={form.firstName}
                        onChange={handleChange('firstName')}
                        className="dt-demo-input"
                        autoComplete="given-name"
                      />
                      <FieldErrorPill
                        id="demo-err-firstName"
                        message={errors.firstName}
                        trigger={triggers.firstName || 0}
                        align="left"
                      />
                    </label>

                    <label ref={setFieldRef('lastName')} className="dt-demo-field" data-slot="field">
                      <span className="dt-demo-label">Last name</span>
                      <input
                        ref={setInputRef('lastName')}
                        type="text"
                        name="last_name"
                        required
                        aria-invalid={errors.lastName ? 'true' : undefined}
                        aria-describedby={errors.lastName ? 'demo-err-lastName' : undefined}
                        placeholder="Lee"
                        value={form.lastName}
                        onChange={handleChange('lastName')}
                        className="dt-demo-input"
                        autoComplete="family-name"
                      />
                      <FieldErrorPill
                        id="demo-err-lastName"
                        message={errors.lastName}
                        trigger={triggers.lastName || 0}
                        align="left"
                      />
                    </label>
                  </div>

                  <label ref={setFieldRef('email')} className="dt-demo-field" data-slot="field">
                    <span className="dt-demo-label">Work email</span>
                    <input
                      ref={setInputRef('email')}
                      type="email"
                      name="email"
                      required
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'demo-err-email' : undefined}
                      placeholder="sam@juniperdental.com"
                      value={form.email}
                      onChange={handleChange('email')}
                      className="dt-demo-input"
                      autoComplete="email"
                    />
                    <FieldErrorPill
                      id="demo-err-email"
                      message={errors.email}
                      trigger={triggers.email || 0}
                      align="left"
                    />
                  </label>

                  <div className="dt-demo-row">
                    <label ref={setFieldRef('company')} className="dt-demo-field" data-slot="field">
                      <span className="dt-demo-label">Company</span>
                      <input
                        ref={setInputRef('company')}
                        type="text"
                        name="company"
                        required
                        aria-invalid={errors.company ? 'true' : undefined}
                        aria-describedby={errors.company ? 'demo-err-company' : undefined}
                        placeholder="Juniper Dental"
                        value={form.company}
                        onChange={handleChange('company')}
                        className="dt-demo-input"
                        autoComplete="organization"
                      />
                      <FieldErrorPill
                        id="demo-err-company"
                        message={errors.company}
                        trigger={triggers.company || 0}
                        align="left"
                      />
                    </label>

                    <label className="dt-demo-field">
                      <span className="dt-demo-label">Phone</span>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+1 512 555 0186"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        className="dt-demo-input"
                        autoComplete="tel"
                      />
                    </label>
                  </div>

                  <div className="dt-demo-row">
                    <label ref={setFieldRef('callsPerWeek')} className="dt-demo-field" data-slot="field">
                      <span className="dt-demo-label">Calls a week</span>
                      <span className="dt-demo-select-wrap">
                        <select
                          ref={setInputRef('callsPerWeek')}
                          name="calls_per_week"
                          required
                          aria-invalid={errors.callsPerWeek ? 'true' : undefined}
                          aria-describedby={errors.callsPerWeek ? 'demo-err-callsPerWeek' : undefined}
                          value={form.callsPerWeek}
                          onChange={handleChange('callsPerWeek')}
                          className="dt-demo-select"
                        >
                          <option value="" disabled>
                            Choose a range
                          </option>
                          {DEMO_CALL_RANGES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <svg
                          className="dt-demo-chevron"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 5.25L7 8.75L10.5 5.25"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <FieldErrorPill
                        id="demo-err-callsPerWeek"
                        message={errors.callsPerWeek}
                        trigger={triggers.callsPerWeek || 0}
                        align="left"
                      />
                    </label>

                    <label ref={setFieldRef('industry')} className="dt-demo-field" data-slot="field">
                      <span className="dt-demo-label">Industry</span>
                      <span className="dt-demo-select-wrap">
                        <select
                          ref={setInputRef('industry')}
                          name="industry"
                          required
                          aria-invalid={errors.industry ? 'true' : undefined}
                          aria-describedby={errors.industry ? 'demo-err-industry' : undefined}
                          value={form.industry}
                          onChange={handleChange('industry')}
                          className="dt-demo-select"
                        >
                          <option value="" disabled>
                            Choose one
                          </option>
                          {DEMO_INDUSTRIES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <svg
                          className="dt-demo-chevron"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 5.25L7 8.75L10.5 5.25"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <FieldErrorPill
                        id="demo-err-industry"
                        message={errors.industry}
                        trigger={triggers.industry || 0}
                        align="left"
                      />
                    </label>
                  </div>

                  <label className="dt-demo-field">
                    <span className="dt-demo-label">What should the agent handle?</span>
                    <textarea
                      name="notes"
                      placeholder="Bookings, reminders, after hours calls"
                      value={form.notes}
                      onChange={handleChange('notes')}
                      className="dt-demo-textarea"
                    />
                  </label>

                  <p className="dt-demo-note">We reply within one working day. No sales pressure, ever.</p>

                  <button type="submit" className="dt-demo-submit">
                    Book my demo
                  </button>
                </form>
              )}

              <aside className="dt-demo-side" data-framer-name="Side">
                <div className="dt-demo-steps-card" data-framer-name="Card · What happens next">
                  <h2 className="dt-demo-side-title">What happens next</h2>
                  <ol className="dt-demo-steps-list">
                    {DEMO_NEXT_STEPS.map((step, idx) => (
                      <li key={step.num} className="dt-demo-step-item">
                        <span
                          className={`dt-demo-step-badge ${idx === 0 ? 'is-accent' : ''}`}
                          aria-hidden="true"
                        >
                          {step.num}
                        </span>
                        <div className="dt-demo-step-text">
                          <p className="dt-demo-step-title">{step.title}</p>
                          <p className="dt-demo-step-body">{step.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="dt-demo-quote-card" data-framer-name="Card · Quote">
                  <blockquote className="dt-demo-quote">
                    Halfway through the demo I forgot I was talking to software. We signed up that
                    day.
                  </blockquote>
                  <div className="dt-demo-quote-who">
                    <img
                      src="/images/demo-grace.jpg"
                      alt="Grace Owusu, practice manager at Juniper Dental, a CallAnswerDesk customer"
                      className="dt-demo-quote-avatar"
                    />
                    <div className="dt-demo-quote-meta">
                      <p className="dt-demo-quote-name">Grace Owusu</p>
                      <p className="dt-demo-quote-role">Practice manager, Juniper Dental</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: FAQs */}
      <FaqsSection
        id="demo-faqs"
        eyebrow="FAQs"
        headingLead="Before you"
        headingMuted="book."
        items={DEMO_FAQS}
        idPrefix="demo-faq"
      />
    </div>
  );
}
