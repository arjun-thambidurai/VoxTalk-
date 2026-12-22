import { useState } from 'react';
import { DASHBOARD_CALLS, OUTBOUND_LEADS } from '../data/siteData';
import { CheckGreenIcon, DownloadSmallIcon, PhoneSmallIcon } from './Icons';
import { IncomingCallCard } from './IncomingCallCard';
import { Spinner } from './Spinner';

const CALENDAR_DAYS_W1 = ['10', '11', '12', '13', '14', '15', '16'];
const CALENDAR_DAYS_W2 = ['17', '18', '19', '20', '21', '22', '23'];
const SOFT_DAYS = new Set(['11', '14', '17', '19']);

export function ProductPanelsSection() {
  const [schedHover, setSchedHover] = useState(false);
  const [outboundHover, setOutboundHover] = useState(false);

  return (
    <section id="product" className="dt-product-section" data-framer-name="Product panels">
      {/* Panel 1: AI Receptionist */}
      <div className="dt-receptionist-panel" data-framer-name="AI Receptionist">
        <div className="dt-receptionist-side" data-framer-name="Side">
          <div className="dt-receptionist-top">
            <p className="dt-label-13">AI Receptionist</p>
            <IncomingCallCard />
          </div>

          <div className="dt-panel-copy">
            <h3 className="dt-h3-34">
              <span>Picks up on ring one,</span>
              <br />
              <span className="dt-text-dim">every time.</span>
            </h3>
            <p className="dt-panel-body">
              Answers in a warm, natural voice, knows your prices and policies, and never puts a
              caller on hold.
            </p>
          </div>

          <div className="dt-panel-spinner-mobile" aria-hidden="true">
            <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
          </div>
        </div>

        <div className="dt-dashboard-area" data-framer-name="App area">
          <div className="dt-dashboard-shell" data-framer-name="Dashboard">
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

      {/* Panel 2: AI Scheduling & AI Outbound */}
      <div className="dt-dual-row">
        {/* AI Scheduling */}
        <div
          className={`dt-half-panel ${schedHover ? 'is-hovered' : ''}`}
          data-framer-name="AI Scheduling"
          onMouseEnter={() => setSchedHover(true)}
          onMouseLeave={() => setSchedHover(false)}
        >
          <div className="dt-half-top">
            <p className="dt-label-13">AI Scheduling</p>
            <div className="dt-collage-area">
              <div className="dt-collage">
                <div className="dt-sched-calendar dt-parallax-left" data-framer-name="Calendar card">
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
                    alt="Customer confirming an appointment booked by the AI scheduling agent"
                    loading="lazy"
                    style={{ objectPosition: '50% 20%' }}
                  />
                </div>

                <div
                  className="dt-sched-reminder dt-parallax-right"
                  data-framer-name="Text reminder card"
                >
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

                <div
                  className="dt-sched-confirm dt-parallax-left"
                  data-framer-name="Confirmation card"
                >
                  <div className="dt-confirm-icon is-green">
                    <CheckGreenIcon size={14} />
                  </div>
                  <div className="dt-confirm-text">
                    <p className="dt-confirm-title">Thu 13, 3:40 pm</p>
                    <p className="dt-confirm-sub">Cleaning with Dr. Patel</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="dt-panel-copy">
            <h3 className="dt-h3-34">
              <span>Books, moves, cancels.</span>
              <br />
              <span className="dt-text-dim">While you sleep.</span>
            </h3>
            <p className="dt-panel-body">
              Syncs with your calendar, sends confirmations by text and cuts no-shows with friendly
              reminder calls.
            </p>
          </div>

          <div className="dt-corner-spinner" aria-hidden="true">
            <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
          </div>
        </div>

        {/* AI Outbound */}
        <div
          className={`dt-half-panel ${outboundHover ? 'is-hovered' : ''}`}
          data-framer-name="AI Outbound"
          onMouseEnter={() => setOutboundHover(true)}
          onMouseLeave={() => setOutboundHover(false)}
        >
          <div className="dt-half-top">
            <p className="dt-label-13">AI Outbound</p>
            <div className="dt-collage-area">
              <div className="dt-collage">
                <div
                  className="dt-outbound-queue dt-parallax-left"
                  data-framer-name="Lead queue card"
                >
                  {OUTBOUND_LEADS.map((lead, idx) => (
                    <div
                      key={lead.name}
                      className={`dt-lead-row ${lead.active ? 'is-active' : ''} ${idx === 2 ? 'has-border' : ''}`}
                    >
                      <img
                        src={lead.src}
                        alt={lead.alt}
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
                    src="/images/orbit-02.jpg"
                    alt="Lead answering a callback from the AI outbound agent"
                    loading="lazy"
                    style={{ objectPosition: '50% 18%' }}
                  />
                </div>

                <div
                  className="dt-outbound-confirm dt-parallax-left"
                  data-framer-name="Confirmation card"
                >
                  <div className="dt-confirm-icon is-orange">
                    <PhoneSmallIcon color="#02CCFE" size={14} />
                  </div>
                  <div className="dt-confirm-text">
                    <p className="dt-confirm-title">Called back in 47 s</p>
                    <p className="dt-confirm-sub">Lead qualified, sent to CRM</p>
                  </div>
                </div>

                <div
                  className="dt-outbound-speed dt-parallax-right"
                  data-framer-name="Speed to lead card"
                >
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
            <h3 className="dt-h3-34">
              <span>Calls every lead back</span>
              <br />
              <span className="dt-text-dim">before they cool off.</span>
            </h3>
            <p className="dt-panel-body">
              Follows up on forms, renewals and missed calls in under a minute, then books the
              meeting for your team.
            </p>
          </div>

          <div className="dt-corner-spinner" aria-hidden="true">
            <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
          </div>
        </div>
      </div>
    </section>
  );
}
