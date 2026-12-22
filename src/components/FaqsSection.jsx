import { useState } from 'react';
import { FAQS } from '../data/siteData';
import { PlusIcon } from './Icons';

export function FaqsSection({
  id = 'faqs',
  eyebrow = 'FAQs',
  headingLead = 'Real questions.',
  headingMuted = 'Straight answers.',
  items = FAQS,
  idPrefix = 'faq',
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id={id} className="dt-split-section" data-framer-name="FAQs">
      <div className="dt-split-inner">
        <div className="dt-split-left">
          <p className="dt-eyebrow">{eyebrow}</p>
        </div>

        <div className="dt-split-right">
          <div className="dt-faqs-head-wrap">
            <h2 className="dt-h2-64">
              <span>{headingLead}</span>
              <br />
              <span className="dt-text-dim">{headingMuted}</span>
            </h2>
          </div>

          <div className="dt-faqs-list">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${idPrefix}-panel-${idx}`;
              const btnId = `${idPrefix}-btn-${idx}`;
              return (
                <div key={item.question} className="dt-faq-item">
                  <div className="dt-faq-line" />
                  <button
                    id={btnId}
                    type="button"
                    className="dt-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                  >
                    <span className="dt-faq-question">{item.question}</span>
                    <span className="dt-faq-icon-box" aria-hidden="true">
                      <PlusIcon open={isOpen} />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`dt-faq-answer-wrap ${isOpen ? 'is-open' : ''}`}
                    inert={!isOpen}
                  >
                    <div className="dt-faq-answer-inner">
                      <p className="dt-faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
