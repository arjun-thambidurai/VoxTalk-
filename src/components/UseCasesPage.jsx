import { useState } from 'react';
import { DASHBOARD_CALLS, USE_CASE_INDUSTRIES, USE_CASE_LEADS } from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { CheckGreenIcon, DownloadSmallIcon, PhoneSmallIcon } from './Icons';
import { Spinner } from './Spinner';

const CALENDAR_DAYS_W1 = ['10', '11', '12', '13', '14', '15', '16'];
const CALENDAR_DAYS_W2 = ['17', '18', '19', '20', '21', '22', '23'];
const SOFT_DAYS = new Set(['11', '14', '17', '19']);

export function UseCasesPage({ onNavigate }) {
  const [schedHover, setSchedHover] = useState(false);
  const [outboundHover, setOutboundHover] = useState(false);

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Use cases hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Use cases</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Built for busy</span>
                <br />
                <span className="dt-text-dim">phone lines.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  From dental front desks to HVAC dispatch, CallAnswerDesk picks up every call, books the
                  work and keeps your people on the jobs that need them.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="/pricing"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/pricing');
                    }}
                  >
                    Get started
                  </a>
                  <a
                    href="/demo"
                    className="dt-cta-pill dt-cta-outline"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/demo');
                    }}
                  >
                    Book a demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six industries */}
      <section className="dt-split-section" data-framer-name="Industries">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Industries</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Six industries,</span>
                <br />
                <span className="dt-text-dim">one calm voice.</span>
              </h2>

              <div className="dt-uc-grid">
                {USE_CASE_INDUSTRIES.map((item) => (
                  <article key={item.title} className="dt-uc-card">
                    <div className="dt-uc-img-wrap">
                      <img src={item.src} alt={item.alt} loading="lazy" />
                      <span className="dt-uc-tag-white">{item.tag}</span>
                    </div>
                    <div className="dt-uc-body">
                      <h3>{item.title}</h3>
                      <p className="dt-text-dim">{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Showcase: Front desk + Scheduling + Lead follow-up */}
      <section className="dt-product-section dt-bento-top-gap" data-framer-name="Use case panels">
        <div className="dt-receptionist-panel" data-framer-name="Front desk">
          <div className="dt-receptionist-side">
            <div className="dt-receptionist-top">
              <p className="dt-label-13">Front desk</p>
            </div>
            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>A receptionist</span>
                <br />
                <span className="dt-text-dim">that never clocks out.</span>
              </h2>
              <p className="dt-panel-body">
                Every call answered on the first ring, in your tone, with your answers. Your team
                sees it all live.
              </p>
            </div>
          </div>

          <div className="dt-dashboard-area">
            <div className="dt-dashboard-shell">
              <div className="dt-dashboard-toolbar">
                <div className="dt-dashboard-left">
                  <div className="dt-dashboard-spinner">
                    <Spinner dot={3.5} distance={7.5} color="#ffffff" duration={1} />
                  </div>
                  <p className="dt-dashboard-crumb">
                    <span className="dt-crumb-dim">Dashboard / </span>
                    <span className="dt-crumb-white">Juniper Dental</span>
                  </p>
                </div>
                <div className="dt-dashboard-actions">
                  <span className="dt-mini-live">
                    <i className="dt-live-dot" aria-hidden="true" />
                    <span>4 live</span>
                  </span>
                  <span className="dt-mini-orange">+ New agent</span>
                  <span className="dt-mini-dark">Export</span>
                </div>
              </div>
              <div className="dt-dashboard-grid">
                {DASHBOARD_CALLS.map((card) => (
                  <div key={card.status} className="dt-dash-card">
                    <img
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      style={{ objectPosition: card.objectPosition }}
                    />
                    <div className="dt-dash-card-icons" aria-hidden="true">
                      <span className="dt-circle-white">
                        <PhoneSmallIcon color="#050409" size={12} />
                      </span>
                      <span className="dt-circle-orange">
                        <DownloadSmallIcon color="#ffffff" size={12} />
                      </span>
                    </div>
                    <div className="dt-dash-status-pill">
                      <i
                        className={`dt-status-sq ${card.live ? 'is-live' : 'is-ok'}`}
                        aria-hidden="true"
                      />
                      <span>{card.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="dt-dual-row">
          {/* Scheduling */}
          <div
            className={`dt-half-panel ${schedHover ? 'is-hovered' : ''}`}
            data-framer-name="Scheduling"
            onMouseEnter={() => setSchedHover(true)}
            onMouseLeave={() => setSchedHover(false)}
          >
            <div className="dt-half-top">
              <p className="dt-label-13">Scheduling</p>
              <div className="dt-collage-area">
                <div className="dt-collage">
                  <div className="dt-sched-calendar dt-parallax-left">
                    <div className="dt-cal-header">
                      <span className="dt-cal-month">November</span>
                      <span className="dt-cal-week">Week 46</span>
                    </div>
                    <div className="dt-cal-grid">
                      <div className="dt-cal-row dt-cal-weekdays">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                          <span key={i}>{d}</span>
                        ))}
                      </div>
                      <div className="dt-cal-row">
                        {CALENDAR_DAYS_W1.map((d) => (
                          <span
                            key={d}
                            className={
                              d === '13'
                                ? 'dt-cal-day is-active'
                                : SOFT_DAYS.has(d)
                                  ? 'dt-cal-day is-soft'
                                  : 'dt-cal-day'
                            }
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                      <div className="dt-cal-row">
                        {CALENDAR_DAYS_W2.map((d) => (
                          <span
                            key={d}
                            className={SOFT_DAYS.has(d) ? 'dt-cal-day is-soft' : 'dt-cal-day'}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="dt-sched-photo">
                    <img
                      src="/images/orbit-09.jpg"
                      alt="Customer confirming an appointment booked by CallAnswerDesk"
                      style={{ objectPosition: '50% 20%' }}
                    />
                  </div>

                  <div className="dt-sched-reminder dt-parallax-right">
                    <div className="dt-sms-header">
                      <span className="dt-sms-title">Text reminder</span>
                      <span className="dt-sms-time">9:02 am</span>
                    </div>
                    <div className="dt-sms-bubble">
                      Hi Sam, see you Thu 13 at 3:40 pm with Dr. Patel. Reply C to confirm.
                    </div>
                    <div className="dt-sms-reply-row">
                      <span className="dt-sms-reply">C</span>
                    </div>
                    <div className="dt-sms-status">Confirmed</div>
                  </div>

                  <div className="dt-sched-confirm dt-parallax-left">
                    <div className="dt-confirm-icon is-green">
                      <CheckGreenIcon size={14} />
                    </div>
                    <div className="dt-confirm-text">
                      <p className="dt-confirm-title">Booked Thu 3:40</p>
                      <p className="dt-confirm-sub">Added to Dr. Patel’s calendar</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>Books, moves and</span>
                <br />
                <span className="dt-text-dim">confirms visits.</span>
              </h2>
              <p className="dt-panel-body">
                Reads your real calendar, offers open slots and texts a reminder the day before.
              </p>
            </div>

            <div className="dt-corner-spinner" aria-hidden="true">
              <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
            </div>
          </div>

          {/* Lead follow-up */}
          <div
            className={`dt-half-panel ${outboundHover ? 'is-hovered' : ''}`}
            data-framer-name="Lead follow-up"
            onMouseEnter={() => setOutboundHover(true)}
            onMouseLeave={() => setOutboundHover(false)}
          >
            <div className="dt-half-top">
              <p className="dt-label-13">Lead follow-up</p>
              <div className="dt-collage-area">
                <div className="dt-collage">
                  <div className="dt-outbound-queue dt-parallax-left">
                    {USE_CASE_LEADS.map((lead, idx) => (
                      <div
                        key={lead.name}
                        className={`dt-lead-row ${lead.active ? 'is-active' : ''} ${idx === 2 ? 'has-border' : ''}`}
                      >
                        <img
                          src={lead.src}
                          alt={lead.name}
                          loading="lazy"
                          className="dt-lead-avatar"
                        />
                        <div className="dt-lead-info">
                          <p className="dt-lead-name">{lead.name}</p>
                          <p className="dt-lead-detail">{lead.detail}</p>
                        </div>
                        <span className={`dt-lead-badge ${lead.active ? 'is-orange' : ''}`}>
                          {lead.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="dt-outbound-photo">
                    <img
                      src="/images/orbit-06.jpg"
                      alt="Lead answering a callback from CallAnswerDesk"
                      loading="lazy"
                      style={{ objectPosition: '50% 25%' }}
                    />
                  </div>

                  <div className="dt-outbound-confirm dt-parallax-left">
                    <div className="dt-confirm-icon is-orange">
                      <PhoneSmallIcon color="#02CCFE" size={14} />
                    </div>
                    <div className="dt-confirm-text">
                      <p className="dt-confirm-title">Called back in 41 s</p>
                      <p className="dt-confirm-sub">Notes added to HubSpot</p>
                    </div>
                  </div>

                  <div className="dt-outbound-speed dt-parallax-right">
                    <p className="dt-speed-label">Speed to lead</p>
                    <p className="dt-speed-value">41 s</p>
                    <div className="dt-speed-bars" aria-hidden="true">
                      <span style={{ height: 34 }} />
                      <span style={{ height: 26 }} />
                      <span style={{ height: 30 }} />
                      <span style={{ height: 22 }} />
                      <span style={{ height: 20 }} />
                      <span style={{ height: 16 }} />
                      <span className="is-accent" style={{ height: 12 }} />
                    </div>
                    <p className="dt-speed-note">Average callback, this week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>Calls new leads</span>
                <br />
                <span className="dt-text-dim">while they are warm.</span>
              </h2>
              <p className="dt-panel-body">
                Form fills and missed calls get a callback in under a minute, with notes in your
                CRM.
              </p>
            </div>

            <div className="dt-corner-spinner" aria-hidden="true">
              <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
            </div>
          </div>
        </div>

        {/* Full-width photo + quote card */}
        <div className="dt-uc-feature-quote">
          <div className="dt-uc-feature-photo">
            <img
              src="/images/uc-dental.jpg"
              alt="Dr. Priya Patel speaking with a patient at Juniper Dental"
            />
          </div>
          <div className="dt-uc-feature-copy">
            <blockquote className="dt-uc-feature-text">
              <span>We stopped losing calls at lunch. </span>
              <span className="dt-text-dim">
                Bookings are up 31% and the front desk finally gets a break.
              </span>
            </blockquote>
            <div className="dt-uc-feature-author">
              <strong>Dr. Priya Patel</strong>
              <span className="dt-text-dim">Owner, Juniper Dental</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed gradient After hours band (matches Step 02 teal->tan->orange) */}
      <section className="dt-step-card dt-step-02 dt-band-section" data-framer-name="After hours">
        <div className="dt-step-top">
          <h2 className="dt-step-h3">
            Open at 2 am,
            <br />
            without the staff.
          </h2>
          <p className="dt-step-num" aria-hidden="true">
            24h
          </p>
        </div>

        <div className="dt-step-details-wrap">
          <div className="dt-step-details">
            <div className="dt-step-col-left">
              <p className="dt-step-eyebrow">After hours</p>
              <p className="dt-step-lead">
                <span>Urgent calls </span>
                <span className="dt-step-lead-muted">
                  reach the on-call tech, the rest wait.
                </span>
              </p>
            </div>
            <div className="dt-step-col-right">
              <p className="dt-step-eyebrow">Separate rules for nights and holidays</p>
            </div>
          </div>
          <div className="dt-step-cta-row">
            <a
              href="/demo"
              className="dt-cta-pill dt-cta-white-s"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/demo');
              }}
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="dt-step-glass">
          <div className="dt-band-chat-wrap">
            <div className="dt-band-chat-head">
              <img src="/images/caller-mateo.jpg" alt="Caller" />
              <div>
                <strong>Late call, 2:14 am</strong>
                <span>Home services, emergency line</span>
              </div>
            </div>

            <div className="dt-band-chat-list">
              <div className="dt-band-bubble is-caller">
                <span>Caller</span>
                <p>Our heating stopped and it is freezing in here.</p>
              </div>
              <div className="dt-band-bubble is-agent">
                <span>Agent</span>
                <p>
                  I am sorry, that sounds miserable. I can get the on-call tech to you within two
                  hours. Is 41 Elm Street right?
                </p>
              </div>
              <div className="dt-band-bubble is-agent">
                <span>Agent</span>
                <p>Done. Sam is on the way and will text you when he is close.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
