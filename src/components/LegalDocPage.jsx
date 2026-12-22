import { useEffect, useState } from 'react';

export function LegalDocPage({ doc }) {
  const { eyebrow, updated, titleLead, titleMuted, intro, sideLabel, lead, sections, contactBody, contactEmail } = doc;
  const [activeId, setActiveId] = useState(sections[0]?.id || '');

  useEffect(() => {
    setActiveId(sections[0]?.id || '');
    const onScroll = () => {
      let current = sections[0]?.id || '';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  const handleTocClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Legal hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">{eyebrow}</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-legal-hero-block">
              <p className="dt-legal-updated">{updated}</p>
              <h1 className="dt-display-xl">
                <span>{titleLead}</span>
                <br />
                <span className="dt-text-dim">{titleMuted}</span>
              </h1>
              <p className="dt-subpage-intro">{intro}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy body + sticky TOC */}
      <section className="dt-split-section" data-framer-name="Legal content">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">{sideLabel}</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-legal-grid">
              <article className="dt-legal-prose">
                <p className="dt-legal-lead">{lead}</p>

                {sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="dt-legal-section">
                    <h2 className="dt-legal-h2">{sec.title}</h2>
                    {sec.body && <p className="dt-legal-body">{sec.body}</p>}
                    {sec.bullets && (
                      <ul className="dt-co-bullets dt-legal-bullets">
                        {sec.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {sec.table && (
                      <div className="dt-legal-table-wrap">
                        <table className="dt-legal-table">
                          <thead>
                            <tr>
                              {sec.table.headers.map((h) => (
                                <th key={h} scope="col">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sec.table.rows.map((row) => (
                              <tr key={row[0]}>
                                <td className="dt-legal-table-key">{row[0]}</td>
                                <td>{row[1]}</td>
                                <td className="dt-legal-table-last">{row[2]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}
              </article>

              <aside className="dt-legal-aside" aria-label="On this page">
                <div className="dt-legal-toc-block">
                  <p className="dt-legal-toc-heading">On this page</p>
                  <nav className="dt-legal-toc">
                    {sections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className={`dt-legal-toc-link ${activeId === sec.id ? 'is-active' : ''}`}
                        onClick={(e) => handleTocClick(e, sec.id)}
                      >
                        {sec.title}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="dt-legal-questions-card">
                  <h3>Questions?</h3>
                  <p className="dt-text-dim">{contactBody}</p>
                  <a href={`mailto:${contactEmail}`} className="dt-legal-email">
                    {contactEmail}
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
