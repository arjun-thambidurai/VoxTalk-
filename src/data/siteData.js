export const ORBIT_ITEMS = [
  {
    src: '/images/orbit-01.jpg',
    alt: 'Woman smiling in a light blue top while speaking on her phone',
    objectPosition: '50% 25%',
    rotate: -10,
  },
  {
    src: '/images/orbit-02.jpg',
    alt: 'Smiling businessman in a suit talking on the phone in an office',
    objectPosition: '50% 20%',
    rotate: 20,
  },
  {
    src: '/images/orbit-03.jpg',
    alt: 'Woman in a dark coat smiling while speaking on the phone outdoors',
    objectPosition: '50% 32%',
    rotate: 2,
  },
  {
    src: '/images/orbit-04.jpg',
    alt: 'Woman wearing glasses in a striped sweater speaking on her phone',
    objectPosition: '55% 28%',
    rotate: 14,
  },
  {
    src: '/images/orbit-05.jpg',
    alt: 'Bearded man in a beanie smiling during an outdoor phone call',
    objectPosition: '40% 25%',
    rotate: -4,
  },
  {
    src: '/images/orbit-06.jpg',
    alt: 'Smiling man speaking on the phone at golden hour',
    objectPosition: '32% 30%',
    rotate: 26,
  },
  {
    src: '/images/orbit-07.jpg',
    alt: 'Woman smiling during a phone call by the coast',
    objectPosition: '55% 32%',
    rotate: -10,
  },
  {
    src: '/images/orbit-08.jpg',
    alt: 'Businessman in a blazer taking a phone call outdoors',
    objectPosition: '50% 22%',
    rotate: 20,
  },
  {
    src: '/images/orbit-09.jpg',
    alt: 'Smiling support agent speaking on the phone with a headset',
    objectPosition: '50% 22%',
    rotate: 2,
  },
];

export const USE_CASE_PILLS = [
  'Bookings',
  'Sales calls',
  'Reminders',
  'After-hours',
  'Surveys',
  'Payments',
  'Follow-ups',
  'Support',
];

export const DASHBOARD_CALLS = [
  {
    src: '/images/caller-ava.jpg',
    alt: 'Caller handled by the AI voice agent, status booked 3:40',
    status: 'Booked 3:40',
    live: false,
    objectPosition: '50% 25%',
  },
  {
    src: '/images/orbit-04.jpg',
    alt: 'Caller handled by the AI voice agent, status on call 01:12',
    status: 'On call 01:12',
    live: true,
    objectPosition: '55% 28%',
  },
  {
    src: '/images/caller-mateo.jpg',
    alt: 'Caller handled by the AI voice agent, status quote sent',
    status: 'Quote sent',
    live: false,
    objectPosition: '50% 25%',
  },
  {
    src: '/images/orbit-01.jpg',
    alt: 'Caller handled by the AI voice agent, status rescheduled',
    status: 'Rescheduled',
    live: false,
    objectPosition: '50% 25%',
  },
  {
    src: '/images/orbit-08.jpg',
    alt: 'Caller handled by the AI voice agent, status paid $45',
    status: 'Paid $45',
    live: false,
    objectPosition: '50% 25%',
  },
  {
    src: '/images/caller-ken.jpg',
    alt: 'Caller handled by the AI voice agent, status handed to staff',
    status: 'Handed to staff',
    live: false,
    objectPosition: '50% 20%',
  },
  {
    src: '/images/orbit-06.jpg',
    alt: 'Caller handled by the AI voice agent, status booked 9:00',
    status: 'Booked 9:00',
    live: false,
    objectPosition: '32% 30%',
  },
  {
    src: '/images/caller-sofia.jpg',
    alt: 'Caller handled by the AI voice agent, status on call 02:05',
    status: 'On call 02:05',
    live: true,
    objectPosition: '50% 20%',
  },
];

export const OUTBOUND_LEADS = [
  {
    name: 'Mateo Ruiz',
    detail: 'Asked for a quote, 2 min ago',
    badge: 'Calling',
    active: true,
    src: '/images/caller-mateo.jpg',
    alt: 'Mateo Ruiz, a lead in the AI outbound call queue',
  },
  {
    name: 'Imani Cole',
    detail: 'Demo request',
    badge: 'Booked',
    active: false,
    src: '/images/caller-imani.jpg',
    alt: 'Imani Cole, a lead in the AI outbound call queue',
  },
  {
    name: 'Ken Watanabe',
    detail: 'Renewal due',
    badge: 'Queued',
    active: false,
    src: '/images/caller-ken.jpg',
    alt: 'Ken Watanabe, a lead in the AI outbound call queue',
  },
];

export const AI_THAT_ITEMS = [
  'Answers every call',
  'Books the appointment',
  'Takes the payment',
  'Speaks 30 languages',
  'Knows when to hand off',
];

export const TRUSTED_LOGOS = [
  { name: 'Juniper Dental', style: 'sans-semibold' },
  { name: 'Calder Hotels', style: 'serif' },
  { name: 'Northfield', style: 'caps' },
  { name: 'brightwater', style: 'light' },
  { name: 'Osprey Motors', style: 'sans-semibold' },
  { name: 'Wren & Co', style: 'serif' },
  { name: 'Mosaic Health', style: 'caps' },
];

export const VOICES = [
  {
    id: 'Ava',
    name: 'Ava',
    trait: 'Friendly',
    line: 'Ava, bright and friendly, American English',
    src: '/images/caller-ava.jpg',
    alt: 'Ava, a friendly AI receptionist voice',
    objectPosition: '50% 20%',
    elevenVoiceId: 'hpp4J3VqNfWAUOO0d1Us',
    sampleText: "Hi, I'm Ava from CallAnswerDesk. How can I help with your appointment today?",
  },
  {
    id: 'Mateo',
    name: 'Mateo',
    trait: 'Warm',
    line: 'Mateo, warm and steady, Spanish and English',
    src: '/images/caller-mateo.jpg',
    alt: 'Mateo, a warm AI receptionist voice',
    objectPosition: '50% 20%',
    elevenVoiceId: 'cjVigY5qzO86Huf0OWal',
    sampleText: "Hey there, I'm Mateo. Thanks for calling—I'd be glad to book your visit.",
  },
  {
    id: 'Imani',
    name: 'Imani',
    trait: 'Calm',
    line: 'Imani, calm and clear, British English',
    src: '/images/caller-imani.jpg',
    alt: 'Imani, a calm AI receptionist voice',
    objectPosition: '50% 15%',
    elevenVoiceId: 'Xb7hH8MSUJpSbSDYk0k2',
    sampleText: "Good day, you've reached CallAnswerDesk. I'm Imani—how may I assist you?",
  },
  {
    id: 'Sofia',
    name: 'Sofia',
    trait: 'Upbeat',
    line: 'Sofia, upbeat, Italian and English',
    src: '/images/caller-sofia.jpg',
    alt: 'Sofia, an upbeat AI receptionist voice',
    objectPosition: '50% 15%',
    elevenVoiceId: 'cgSgspJ2msm6clMCkdW9',
    sampleText: "Hi! I'm Sofia with CallAnswerDesk. Let's get your appointment scheduled right away.",
  },
  {
    id: 'Ken',
    name: 'Ken',
    trait: 'Patient',
    line: 'Ken, patient and precise, Japanese and English',
    src: '/images/caller-ken.jpg',
    alt: 'Ken, a patient AI receptionist voice',
    objectPosition: '50% 15%',
    elevenVoiceId: 'pqHfZKP75CvOlQylNhV4',
    sampleText: 'Hello, this is Ken at CallAnswerDesk. I can help confirm or move your appointment.',
  },
];

export const FAQS = [
  {
    question: 'Will callers know they are talking to AI?',
    answer:
      'CallAnswerDesk sounds natural, but it always introduces itself as your assistant. Honesty builds trust, and callers mostly care that their problem gets solved fast.',
  },
  {
    question: 'What do I need to get started?',
    answer:
      'A phone number, your calendar and a few documents about your business. Most teams are live in an afternoon, with no engineers and no scripts to write.',
  },
  {
    question: 'Can it hand a call to a real person?',
    answer:
      'Yes. Set the rules once and it transfers the caller with a short summary, so nobody has to repeat themselves. If no one picks up, it takes a message.',
  },
  {
    question: 'Which phone systems and tools does it work with?',
    answer:
      'Any number you can forward, plus Google Calendar, Outlook, HubSpot, Salesforce, Stripe, Slack and more. Zapier and webhooks cover the rest.',
  },
  {
    question: "Is my callers' data safe?",
    answer:
      'Calls are encrypted in transit and at rest, stored in the region you choose and deleted on your schedule. We never train shared models on your calls.',
  },
  {
    question: 'How is it priced?',
    answer:
      'Per agent, per month, with minutes included. Every plan starts with a 14-day free trial and 100 free minutes. No card needed to start.',
  },
];

export const MENU_MAIN_LINKS = [
  { label: 'Product', target: '/product' },
  { label: 'Use cases', target: '/use-cases' },
  { label: 'Integrations', target: '/integrations' },
  { label: 'Pricing', target: '/pricing' },
  { label: 'Customers', target: '/customers' },
];

export const MENU_COMPANY_LINKS = [
  { label: 'About', target: '/about' },
  { label: 'Careers', target: '/careers' },
  { label: 'Blog', target: '/blog' },
  { label: 'Changelog', target: '/changelog' },
  { label: 'Security', target: '/legal/security' },
];

export const MENU_SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'X', href: 'https://x.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Product', target: '/product' },
      { label: 'Use cases', target: '/use-cases' },
      { label: 'Integrations', target: '/integrations' },
      { label: 'Pricing', target: '/pricing' },
      { label: 'Changelog', target: '/changelog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', target: '/about' },
      { label: 'Customers', target: '/customers' },
      { label: 'Careers', target: '/careers' },
      { label: 'Blog', target: '/blog' },
      { label: 'Book a demo', target: '/demo' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', target: '/legal/privacy' },
      { label: 'Terms of Service', target: '/legal/terms' },
      { label: 'Cookie Policy', target: '/legal/cookies' },
      { label: 'Security', target: '/legal/security' },
    ],
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For a single location getting started.',
    monthlyPrice: '$79',
    yearlyPrice: '$63',
    monthlyNote: 'per agent, per month',
    yearlyNote: 'per agent, per month, billed yearly',
    ctaLabel: 'Start free trial',
    ctaTarget: '/demo',
    featured: false,
    featuresLabel: 'Includes',
    features: [
      '1 phone number',
      '500 minutes a month',
      'Calendar and CRM sync',
      'Call summaries by email',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'Most popular',
    description: 'For busy teams that live on the phone.',
    monthlyPrice: '$249',
    yearlyPrice: '$199',
    monthlyNote: 'per agent, per month',
    yearlyNote: 'per agent, per month, billed yearly',
    ctaLabel: 'Start free trial',
    ctaTarget: '/demo',
    featured: true,
    featuresLabel: 'Everything in Starter, plus',
    features: [
      '3 phone numbers',
      '2,500 minutes a month',
      'Outbound lead follow-up',
      'Payments and deposits',
      'Live call handoff',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'For groups with many locations.',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    monthlyNote: 'billed yearly',
    yearlyNote: 'billed yearly',
    ctaLabel: 'Talk to sales',
    ctaTarget: '/demo',
    featured: false,
    featuresLabel: 'Everything in Growth, plus',
    features: [
      'Unlimited numbers',
      'Custom minutes',
      'Voice cloning',
      'SSO and audit log',
      'Dedicated success manager',
    ],
  },
];

export const PRICING_COMPARE_GROUPS = [
  {
    group: 'Calls',
    rows: [
      { label: 'Phone numbers', starter: '1', growth: '3', scale: 'Unlimited' },
      { label: 'Minutes a month', starter: '500', growth: '2,500', scale: 'Custom' },
      { label: 'Languages', starter: '30', growth: '30', scale: '30' },
      { label: 'After-hours rules', starter: true, growth: true, scale: true },
      { label: 'Outbound calls', starter: false, growth: true, scale: true },
    ],
  },
  {
    group: 'Tools',
    rows: [
      { label: 'Calendar and CRM sync', starter: true, growth: true, scale: true },
      { label: 'Payments and deposits', starter: false, growth: true, scale: true },
      { label: 'API and webhooks', starter: true, growth: true, scale: true },
      { label: 'Voice cloning', starter: false, growth: false, scale: true },
    ],
  },
  {
    group: 'Support',
    rows: [
      { label: 'Setup help', starter: 'Email', growth: 'Live call', scale: 'Dedicated' },
      { label: 'SSO and audit log', starter: false, growth: false, scale: true },
      { label: 'Uptime commitment', starter: '99.9%', growth: '99.9%', scale: '99.99%' },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. Every plan starts with 14 days free and 100 minutes. No card needed to start.',
  },
  {
    question: 'What happens if I go over my minutes?',
    answer:
      'Nothing gets cut off. Extra minutes are billed at a flat per-minute rate, and we notify you before you cross your monthly limit.',
  },
  {
    question: 'Can I change plans later?',
    answer:
      'Yes. Upgrade, downgrade or add new agents anytime from your dashboard. Changes take effect immediately and are prorated.',
  },
  {
    question: 'Do you offer discounts?',
    answer:
      'Yearly billing saves 20% across Starter and Growth. Non-profits and healthcare groups on multi-location plans qualify for additional volume pricing.',
  },
];

export const DEMO_CALL_RANGES = [
  'Under 50',
  '50 to 200',
  '200 to 1,000',
  '1,000+',
];

export const DEMO_INDUSTRIES = [
  'Dental and medical',
  'Home services',
  'Hotels and hospitality',
  'Auto and dealerships',
  'Property',
  'Other',
];

export const DEMO_NEXT_STEPS = [
  {
    num: '1',
    title: 'We call you back',
    body: 'Within one working day, at a time that suits you.',
  },
  {
    num: '2',
    title: 'We build your agent',
    body: 'Live on the call, with your hours and services.',
  },
  {
    num: '3',
    title: 'You call it yourself',
    body: 'Ring your new agent and try to trip it up.',
  },
];

export const DEMO_FAQS = [
  {
    question: 'Is the demo free?',
    answer:
      'Yes. There is no cost and no card needed. If you like it, you can start a 14 day trial right after.',
  },
  {
    question: 'Who will I talk to?',
    answer:
      'A product specialist who has set up hundreds of agents for teams like yours. No scripts, no pressure.',
  },
  {
    question: 'Do I need to prepare anything?',
    answer:
      'Just five minutes of basics: your hours, your services and how you book. We build the agent with you on the call.',
  },
  {
    question: 'Can my team join?',
    answer:
      'Yes. Bring anyone who answers the phone or runs the front desk. Add their emails when you book.',
  },
];

export const PRODUCT_KNOWLEDGE_DOCS = [
  { name: 'Price list.pdf', updated: '2 min ago' },
  { name: 'Insurance FAQ', updated: 'Yesterday' },
];

export const PRODUCT_HANDOFF_QUEUE = [
  { name: 'Ana Lopez', detail: 'Toothache, since last night', badge: 'Urgent', urgent: true, src: '/images/caller-ava.jpg' },
  { name: 'Ken Watanabe', detail: 'Billing question', badge: 'Agent', urgent: false, src: '/images/caller-ken.jpg' },
];

export const PRODUCT_STATS = [
  { label: 'Response time', value: '300 ms', caption: 'Average reply after the caller stops' },
  { label: 'Uptime', value: '99.99%', caption: 'Across the last 12 months' },
  { label: 'Languages', value: '30', caption: 'Detected in the first sentence' },
  { label: 'Integrations', value: '120+', caption: 'Calendars, CRMs and payments' },
];

export const PRODUCT_FAQS = [
  {
    question: 'How long does setup take?',
    answer:
      'Most teams go live in an afternoon. Connect your number and calendar, add your documents, pick a voice and make a test call.',
  },
  {
    question: 'Can I keep my phone number?',
    answer:
      'Yes. Forward your existing number to CallAnswerDesk or port it over. Callers keep dialling the number they already know.',
  },
  {
    question: 'What happens when the agent is unsure?',
    answer:
      'It never guesses. It follows your hand-off rules, passes the call to the right person with a summary, or takes a message and books a callback.',
  },
  {
    question: 'Does it work after hours?',
    answer:
      'Yes. It answers nights, weekends and holidays, books into your calendar and sends your team a summary in the morning.',
  },
];

export const USE_CASE_INDUSTRIES = [
  {
    tag: 'Clinics',
    title: 'Dental and medical',
    body: 'Books cleanings, checks insurance, sends reminders.',
    src: '/images/uc-dental.jpg',
    alt: 'Dentist talking with a smiling patient in a bright treatment room',
  },
  {
    tag: 'Trades',
    title: 'Home services',
    body: 'Takes job details, quotes call-outs, dispatches the tech.',
    src: '/images/uc-hvac.jpg',
    alt: 'Technician servicing an outdoor air conditioning unit',
  },
  {
    tag: 'Hospitality',
    title: 'Hotels and stays',
    body: 'Handles bookings, late check-ins and room requests.',
    src: '/images/uc-hotel.jpg',
    alt: 'Guests at the reception desk of a calm hotel lobby',
  },
  {
    tag: 'Garages',
    title: 'Auto repair',
    body: 'Schedules service, gives status updates, takes payment.',
    src: '/images/uc-garage.jpg',
    alt: 'Dark gray SUV parked inside a bright, clean service garage',
  },
  {
    tag: 'Sales',
    title: 'Car dealers',
    body: 'Answers stock questions and books test drives.',
    src: '/images/uc-dealers.jpg',
    alt: 'Row of new cars parked outside a car dealership',
  },
  {
    tag: 'Wellness',
    title: 'Clinics and spas',
    body: 'Fills cancellations from the waitlist in minutes.',
    src: '/images/uc-wellness.jpg',
    alt: 'Quiet waiting room with black chairs, a plant and soft ceiling light',
  },
];

export const USE_CASE_LEADS = [
  { name: 'Mateo Ruiz', detail: 'Roof quote, web form', badge: 'Calling', active: true, src: '/images/caller-mateo.jpg' },
  { name: 'Ava Brooks', detail: 'AC repair, missed call', badge: 'Next', active: false, src: '/images/caller-ava.jpg' },
  { name: 'Ken Watanabe', detail: 'Boiler service', badge: 'Queued', active: false, src: '/images/caller-ken.jpg' },
];

export const INTEGRATION_CATEGORIES = [
  'All',
  'Calendar',
  'CRM',
  'Payments',
  'Support',
  'Messaging',
  'Telephony',
  'Automation',
];

export const INTEGRATIONS_LIST = [
  { name: 'Google Calendar', category: 'Calendar', desc: 'Two-way sync for bookings and changes.', logo: '/images/int-gcal.png', color: '#4285f4' },
  { name: 'Outlook', category: 'Calendar', desc: 'Book into shared Microsoft calendars.', logo: '/images/int-outlook.png', color: '#0078d4' },
  { name: 'Calendly', category: 'Calendar', desc: 'Offer your Calendly event types by voice.', logo: '/images/int-calendly.png', color: '#2a83fd' },
  { name: 'HubSpot', category: 'CRM', desc: 'Log every call and update deals.', logo: '/images/int-hubspot.png', color: '#ff7a59' },
  { name: 'Salesforce', category: 'CRM', desc: 'Create leads and tasks from calls.', logo: '/images/int-salesforce.png', color: '#00a1e0' },
  { name: 'Pipedrive', category: 'CRM', desc: 'Move deals forward after each call.', logo: '/images/int-pipedrive.png', color: '#017737' },
  { name: 'Stripe', category: 'Payments', desc: 'Take deposits with a secure text link.', logo: '/images/int-stripe.png', color: '#635bff' },
  { name: 'Square', category: 'Payments', desc: 'Charge cards on file for visits.', logo: '/images/int-square.png', color: '#111114' },
  { name: 'Zendesk', category: 'Support', desc: 'Open and update tickets by phone.', logo: '/images/int-zendesk.png', color: '#03363d' },
  { name: 'Slack', category: 'Messaging', desc: 'Post call summaries to any channel.', logo: '/images/int-slack.png', color: '#4a154b' },
  { name: 'Twilio', category: 'Telephony', desc: 'Bring your own numbers and SIP trunks.', logo: '/images/int-twilio.png', color: '#f22f46' },
  { name: 'Zapier', category: 'Automation', desc: 'Trigger 6,000 apps after every call.', logo: '/images/int-zapier.png', color: '#ff4a00' },
];

export const WEBHOOK_EVENTS = [
  { event: 'call.completed', detail: 'Summary, recording, outcome', code: '200' },
  { event: 'booking.created', detail: 'Thu 13, 3:40 pm, Dr. Patel', code: '200' },
  { event: 'payment.captured', detail: '$45 deposit, Stripe', code: '200' },
  { event: 'handoff.requested', detail: 'Urgent, sent to on-call', code: '200' },
];

export const INTEGRATIONS_FAQS = [
  {
    question: 'Do integrations cost extra?',
    answer:
      'No. Every integration is included on every plan, including the API and webhooks.',
  },
  {
    question: 'How long does it take to connect?',
    answer:
      'Most tools take two minutes. Sign in, pick what CallAnswerDesk can read and book into, then make a test call to see it work.',
  },
  {
    question: 'What if my tool is not listed?',
    answer:
      'Connect it through Zapier or our API and webhooks, or request it. We add new tools every month, starting with the ones customers ask for most.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'CallAnswerDesk only asks for the access each tool needs, encrypts every token and never reads data it does not use on a call. You can disconnect any tool in one click.',
  },
];

export const CUSTOMER_STATS = [
  { label: 'Teams', value: '2,400+', caption: 'From solo clinics to 40 locations' },
  { label: 'Calls answered', value: '18M', caption: 'Since we launched in 2024' },
  { label: 'Average rating', value: '4.9', caption: 'From 600+ reviews' },
  { label: 'More bookings', value: '31%', caption: 'Median in the first 90 days' },
];

export const CUSTOMER_STORIES = [
  {
    industry: 'Dental',
    type: 'stat',
    tone: 'dt-step-01',
    metric: '311',
    metricSub: 'visits a week',
    title: 'How Juniper Dental books 311 visits a week',
    meta: 'Customer story · 6 min',
  },
  {
    industry: 'Home services',
    type: 'chat',
    tone: 'dt-step-03',
    caller: 'Can I move my visit to Friday?',
    agent: 'Done. Friday at 9:00, see you then.',
    title: 'Northside Heating answers every emergency call at 2 am',
    meta: 'Customer story · 5 min',
  },
  {
    industry: 'Hotels',
    type: 'stat',
    tone: 'dt-step-02',
    metric: '0',
    metricSub: 'missed calls',
    title: 'The Larkin cut missed booking calls to zero',
    meta: 'Customer story · 4 min',
  },
  {
    industry: 'Auto repair',
    type: 'audio',
    tone: 'dt-step-04',
    audioLabel: 'Listen to the call · 2 min',
    title: 'Hill Street Garage takes deposits by phone',
    meta: 'Customer story · 4 min',
  },
  {
    industry: 'Wellness',
    type: 'stat',
    tone: 'dt-step-03',
    metric: '11 min',
    metricSub: 'to refill a slot',
    title: 'Fold Spa fills cancellations in eleven minutes',
    meta: 'Customer story · 3 min',
  },
  {
    industry: 'Car dealers',
    type: 'audio',
    tone: 'dt-step-01',
    audioLabel: 'Listen to the call · 2 min',
    title: 'Ridgeway Motors books 40% more test drives',
    meta: 'Customer story · 5 min',
  },
];

export const CUSTOMER_QUOTES = [
  {
    quote: 'Patients tell us the new receptionist is lovely. We have to explain she is software.',
    name: 'Grace Owusu',
    role: 'Practice manager, Juniper Dental',
    src: '/images/demo-grace.jpg',
  },
  {
    quote: 'Nights used to mean a pager and a voicemail box. Now the urgent calls find me and the rest wait politely.',
    name: 'Marcus Reed',
    role: 'Owner, Northside Heating',
    src: '/images/cust-marcus.jpg',
  },
  {
    quote: 'It quotes, books and takes the deposit before my team has finished their coffee.',
    name: 'Priya Shah',
    role: 'Service lead, Hill Street Garage',
    src: '/images/cust-priya.jpg',
  },
];

export const BLOG_CATEGORIES = ['All', 'Research', 'Guides', 'Product', 'Customers', 'Company'];

export const BLOG_FEATURED = {
  category: 'Research',
  readTime: '9 min',
  title: 'Half a second decides a call',
  summary:
    'We studied 2.1 million calls to find out when callers decide to trust the voice on the line. The answer is earlier than you think.',
  caller: 'Hi, do you have anything before Friday?',
  agent: 'Thursday at 3:40. Shall I book it?',
  author: 'Daniel Okafor',
  role: 'Head of Voice',
  date: '12 Oct 2026',
  avatar: '/images/blog-daniel.jpg',
};

export const BLOG_POSTS = [
  {
    category: 'Guides',
    tone: 'dt-step-03',
    type: 'audio',
    audioLabel: 'Listen to the call · 2 min',
    title: 'How to write a greeting callers actually like',
    desc: 'Six lines, tested on real callers.',
    meta: 'Guides · 5 min',
  },
  {
    category: 'Research',
    tone: 'dt-step-02',
    type: 'stat',
    metric: '$1,200',
    metricSub: 'lost each week',
    title: 'Missed calls cost $1,200 a week',
    desc: 'What one unanswered phone really costs.',
    meta: 'Research · 7 min',
  },
  {
    category: 'Product',
    tone: 'dt-step-04',
    type: 'chat',
    caller: '¿Puedo cambiar mi cita?',
    agent: 'Claro. ¿Le va bien el viernes?',
    title: 'Thirty languages, one voice that sounds local',
    desc: 'Switching language mid call, no pause.',
    meta: 'Product · 4 min',
  },
  {
    category: 'Guides',
    tone: 'dt-step-01',
    type: 'audio',
    audioLabel: 'Listen to the call · 2 min',
    title: 'Handing a call to a person, gracefully',
    desc: 'When the agent should step aside.',
    meta: 'Guides · 6 min',
  },
  {
    category: 'Customers',
    tone: 'dt-step-03',
    type: 'stat',
    metric: '0 s',
    metricSub: 'time on hold',
    title: 'What 400 front desks taught us about hold music',
    desc: 'Short answer: nobody wants it.',
    meta: 'Customers · 5 min',
  },
  {
    category: 'Company',
    tone: 'dt-step-02',
    type: 'chat',
    caller: 'Every business deserves to pick up.',
    agent: 'Let us get to work.',
    title: 'We raised our Series A to answer every call',
    desc: 'A note from Maya on what comes next.',
    meta: 'Company · 3 min',
  },
];

export const ABOUT_FACTS = [
  { label: 'Founded', value: '2024' },
  { label: 'Offices', value: 'San Francisco, Lisbon' },
  { label: 'Team', value: '48 people' },
  { label: 'Funding', value: 'Series A' },
  { label: 'Calls answered', value: '18 million' },
];

export const ABOUT_VALUES = [
  {
    num: '01',
    title: 'Calm over clever',
    body: 'A caller should feel looked after, not impressed. We tune for warmth and clarity first.',
  },
  {
    num: '02',
    title: 'Small teams first',
    body: 'We build for the four-chair practice and the two-van trade, not just the enterprise.',
  },
  {
    num: '03',
    title: 'Earn every call',
    body: 'Trust is won one conversation at a time. We measure ourselves by the calls that go well.',
  },
];

export const ABOUT_TEAM = [
  { name: 'Maya Ellis', role: 'Founder and CEO', src: '/images/team-maya.jpg' },
  { name: 'Daniel Okafor', role: 'CTO', src: '/images/blog-daniel.jpg' },
  { name: 'Inês Duarte', role: 'Head of Voice', src: '/images/team-ines.jpg' },
  { name: 'Leo Martins', role: 'Engineering lead', src: '/images/team-leo.jpg' },
  { name: 'Amara Lewis', role: 'Head of Customer Success', src: '/images/team-amara.jpg' },
  { name: 'Rafael Costa', role: 'Design lead', src: '/images/team-rafael.jpg' },
  { name: 'Tomás Reyes', role: 'Product manager', src: '/images/team-tomas.jpg' },
  { name: 'Sara Haddad', role: 'Research scientist', src: '/images/team-sara.jpg' },
];

export const ABOUT_OFFICES = [
  {
    city: 'San Francisco',
    desc: 'Product, sales and support',
    src: '/images/office-sf.jpg',
    alt: 'CallAnswerDesk office in San Francisco',
  },
  {
    city: 'Lisbon',
    desc: 'Voice research and engineering',
    src: '/images/office-lisbon.jpg',
    alt: 'CallAnswerDesk office in Lisbon',
  },
];

export const ABOUT_HIRING_PREVIEW = [
  { title: 'Senior Voice AI Engineer', location: 'Lisbon or remote', badge: 'New' },
  { title: 'Product Designer', location: 'San Francisco', badge: 'Open' },
  { title: 'Customer Success Manager', location: 'Remote, US', badge: 'Open' },
  { title: 'Account Executive', location: 'San Francisco', badge: 'Open' },
];

export const CAREERS_BENEFITS = [
  {
    num: '01',
    title: 'Equity for everyone',
    body: 'Every person who joins owns a real part of what we build.',
  },
  {
    num: '02',
    title: 'Remote friendly',
    body: 'Work from SF, Lisbon or anywhere within four hours of either.',
  },
  {
    num: '03',
    title: 'Health, fully covered',
    body: 'Medical, dental and vision for you and your family.',
  },
  {
    num: '04',
    title: 'Learning budget',
    body: '$2,000 a year for courses, books and conferences.',
  },
  {
    num: '05',
    title: 'Real time off',
    body: 'Five weeks of holiday plus the last week of December.',
  },
  {
    num: '06',
    title: 'Team weeks',
    body: 'We meet in person twice a year, somewhere warm.',
  },
];

export const CAREERS_TEAMS = [
  {
    team: 'Engineering',
    count: '3 roles',
    roles: [
      { title: 'Senior Voice AI Engineer', isNew: true, location: 'Lisbon or remote', type: 'Full time' },
      { title: 'Backend Engineer, Telephony', isNew: false, location: 'Lisbon', type: 'Full time' },
      { title: 'Staff Engineer, Platform', isNew: false, location: 'San Francisco', type: 'Full time' },
    ],
  },
  {
    team: 'Design and product',
    count: '2 roles',
    roles: [
      { title: 'Product Designer', isNew: false, location: 'San Francisco', type: 'Full time' },
      { title: 'Product Manager, Integrations', isNew: false, location: 'Remote, US', type: 'Full time' },
    ],
  },
  {
    team: 'Customers and sales',
    count: '3 roles',
    roles: [
      { title: 'Customer Success Manager', isNew: false, location: 'Remote, US', type: 'Full time' },
      { title: 'Account Executive', isNew: false, location: 'San Francisco', type: 'Full time' },
      { title: 'Support Specialist', isNew: false, location: 'Lisbon', type: 'Part time' },
    ],
  },
];

export const CHANGELOG_ENTRIES = [
  {
    date: '28 Oct 2026',
    version: 'v3.4',
    tags: [{ label: 'New', accent: true }],
    title: 'Live call takeover',
    body: 'Listen to any call in real time and take over with one tap. The caller hears a short hand-off line and never waits on hold.',
    bullets: [
      'Join from the dashboard or the iOS app',
      'The agent passes you a summary as you join',
      'Works on every plan',
    ],
    preview: {
      tone: 'dt-step-03',
      pill: 'Takeover',
      type: 'chat',
      caller: 'Let me bring in Sara, one moment.',
      callerLabel: 'Agent',
      agent: 'Hi Sam, I have your details here.',
      agentLabel: 'Sara',
    },
  },
  {
    date: '14 Oct 2026',
    version: 'v3.3',
    tags: [{ label: 'New', accent: true }],
    title: 'Twelve new voices',
    body: 'Six languages, twelve new voices, each recorded with a professional voice actor who is paid for every minute used.',
    bullets: [
      'Portuguese, Hindi, Arabic, Japanese, Polish and Dutch',
      'Preview every voice before you switch',
    ],
  },
  {
    date: '30 Sept 2026',
    version: 'v3.2',
    tags: [{ label: 'Improved', accent: false }],
    title: 'Faster first replies',
    body: 'Median response time fell from 620 ms to 290 ms. Calls feel like a conversation instead of a queue.',
    bullets: [
      'Streaming speech recognition at the edge',
      'Replies drafted while the caller is still talking',
    ],
    preview: {
      tone: 'dt-step-01',
      pill: 'Speed',
      type: 'stat',
      metric: '290 ms',
      metricSub: 'Median first reply',
    },
  },
  {
    date: '16 Sept 2026',
    version: 'v3.1',
    tags: [{ label: 'New', accent: true }],
    title: 'Deposits by phone',
    body: 'Take card deposits during the call with Stripe. The caller reads their card once and gets a receipt by text.',
    bullets: [
      'PCI compliant, no card data stored',
      'Refunds from the dashboard',
    ],
  },
  {
    date: '2 Sept 2026',
    version: 'v3.0',
    tags: [
      { label: 'Improved', accent: false },
      { label: 'Fixed', accent: false },
    ],
    title: 'Summaries in Slack',
    body: 'Every call now lands in a Slack channel of your choice with a one line summary, the caller and what was booked.',
    bullets: [
      'Pick channels per location',
      'Fixed a bug where long voicemails were cut short',
    ],
    preview: {
      tone: 'dt-step-02',
      pill: 'Slack',
      type: 'audio',
      audioLabel: 'Listen to the call · 2 min',
    },
  },
];

export const SECURITY_CERTS = [
  { code: 'S2', badge: 'Audited', title: 'SOC 2 Type II', desc: 'Independent audit renewed every year.', bg: '#8b7cf6', fg: '#ffffff' },
  { code: 'H', badge: 'Healthcare', title: 'HIPAA', desc: 'BAA available on Growth and Scale.', bg: '#16161a', fg: '#ffffff' },
  { code: 'G', badge: 'Privacy', title: 'GDPR', desc: 'EU data stays in EU data centres.', bg: '#32c967', fg: '#050409' },
  { code: 'P', badge: 'Payments', title: 'PCI DSS', desc: 'Card details never touch our servers.', bg: '#02ccfe', fg: '#050409' },
];

export const SECURITY_CONTROLS = [
  { name: 'Single sign-on', desc: 'SAML and SCIM on Scale', status: 'On' },
  { name: 'Audit log', desc: 'Every view and export recorded', status: 'On' },
  { name: 'Call redaction', desc: 'Card numbers removed from recordings', status: 'On' },
  { name: 'Data retention', desc: 'Recordings kept for 30 days', status: '30 d' },
];

export const SECURITY_FACTS = [
  { label: 'Data centres', value: 'US and EU' },
  { label: 'Uptime', value: '99.99%' },
  { label: 'Pen tests', value: 'Twice a year' },
  { label: 'Bug bounty', value: 'Paid' },
  { label: 'Status', value: 'All systems normal' },
];

export const SECURITY_FAQS = [
  {
    question: 'Do you train AI models on my calls?',
    answer:
      'No. Your calls and documents are only used to run your agent. They are never used to train shared models.',
  },
  {
    question: 'Can you sign a BAA?',
    answer:
      'Yes. Healthcare teams on Growth and Scale can sign a Business Associate Agreement with us before going live.',
  },
  {
    question: 'Where is my data stored?',
    answer:
      'In encrypted data centres in the United States or the European Union. You pick the region when you create your account.',
  },
  {
    question: 'How do I delete my data?',
    answer:
      'Delete single calls from the dashboard, or ask us to remove your whole account. Everything is erased within 30 days.',
  },
];

export const PRIVACY_POLICY_SECTIONS = [
  {
    id: 'what-we-collect',
    title: 'What we collect',
    bullets: [
      'Account details such as your name, work email and company',
      'Call audio, transcripts and summaries for calls our agent answers',
      'Booking details the caller shares, like name, phone number and time',
      'Usage data from the dashboard, such as pages viewed and settings changed',
    ],
  },
  {
    id: 'call-recordings',
    title: 'Call recordings',
    body: 'Callers always hear that the call may be recorded. You choose whether recordings are kept, and for how long, from your dashboard. Transcripts can be kept without audio.',
  },
  {
    id: 'how-we-use-data',
    title: 'How we use data',
    body: 'We use data to answer and route calls, book appointments, send summaries and improve the accuracy of your own agent. We never sell personal data and we never train shared models on your calls without written consent.',
  },
  {
    id: 'who-we-share-it-with',
    title: 'Who we share it with',
    body: 'We share data only with the tools you connect, such as your calendar or CRM, and with vetted processors that host and run our service. A full list of processors is available on request.',
  },
  {
    id: 'how-long-we-keep-it',
    title: 'How long we keep it',
    body: 'Account data is kept while your account is open. Call data follows the retention period you set, from 24 hours to 2 years, and is deleted within 30 days of closing your account.',
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: 'You can access, correct, export or delete personal data at any time. Callers can ask the business they called, or write to us directly, and we will help within 30 days.',
  },
];

export const PRIVACY_DOC = {
  eyebrow: 'Legal',
  updated: 'Last updated 1 November 2026',
  titleLead: 'Privacy',
  titleMuted: 'Policy.',
  intro:
    'What we collect when CallAnswerDesk answers your calls, why we collect it and the choices you have. Written to be read, not skimmed past.',
  sideLabel: 'Privacy',
  lead: 'CallAnswerDesk, Inc. (“CallAnswerDesk”, “we”) answers phone calls for businesses. This policy explains how we handle personal data for our customers, the people who call them and visitors to this website.',
  sections: PRIVACY_POLICY_SECTIONS,
  contactBody: 'Our privacy team answers every message within five working days.',
  contactEmail: 'privacy@callanswerdesk.ai',
};

export const TERMS_DOC = {
  eyebrow: 'Legal',
  updated: 'Last updated 1 November 2026',
  titleLead: 'Terms of',
  titleMuted: 'Service.',
  intro:
    'The agreement between you and CallAnswerDesk when you use our voice agents, dashboard and API. Plain words wherever the law allows.',
  sideLabel: 'Terms',
  lead: 'These terms apply when you create a CallAnswerDesk account or use our service on behalf of a business. By using CallAnswerDesk you agree to them.',
  sections: [
    {
      id: 'using-callanswerdesk',
      title: 'Using CallAnswerDesk',
      body: 'You must be at least 18 and authorised to act for the business you sign up. You are responsible for the phone numbers you connect and for telling callers that an AI agent may answer.',
    },
    {
      id: 'your-account',
      title: 'Your account',
      bullets: [
        'Keep your login details safe and use two-factor sign in',
        'Invite only people who work for your business',
        'Tell us straight away if you think your account is at risk',
      ],
    },
    {
      id: 'plans-and-billing',
      title: 'Plans and billing',
      body: 'Paid plans are billed monthly or yearly in advance. Extra minutes are billed at the end of each month. You can cancel any time and keep access until the end of the period you paid for.',
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable use',
      body: 'Do not use CallAnswerDesk for spam, robocalls, harassment, emergency services or anything unlawful. We may pause an agent that breaks these rules and will always tell you why.',
    },
    {
      id: 'your-content',
      title: 'Your content',
      body: 'You own your call recordings, transcripts and business information. You give us permission to process them only to run the service for you.',
    },
    {
      id: 'liability',
      title: 'Liability',
      body: 'We work hard to keep CallAnswerDesk running, but the service is provided as is. Our total liability is limited to the fees you paid in the twelve months before a claim.',
    },
    {
      id: 'changes',
      title: 'Changes',
      body: 'If we change these terms in a way that matters, we will email you at least 30 days before the change takes effect.',
    },
  ],
  contactBody: 'Questions about these terms go straight to our legal team.',
  contactEmail: 'legal@callanswerdesk.ai',
};

export const COOKIES_DOC = {
  eyebrow: 'Legal',
  updated: 'Last updated 1 November 2026',
  titleLead: 'Cookie',
  titleMuted: 'Policy.',
  intro:
    'The small files this website stores in your browser, what each one does and how to turn them off.',
  sideLabel: 'Cookies',
  lead: 'This policy covers callanswerdesk.ai and the CallAnswerDesk dashboard. Our voice agents do not use cookies, because phone calls do not have browsers.',
  sections: [
    {
      id: 'what-cookies-are',
      title: 'What cookies are',
      body: 'Cookies are small text files a website saves in your browser. They help the site remember you, keep you signed in and tell us which pages are useful.',
    },
    {
      id: 'cookies-we-use',
      title: 'Cookies we use',
      body: 'We keep the list short. Strictly necessary cookies are always on. Everything else waits for your consent.',
      table: {
        headers: ['Cookie', 'Purpose', 'Lasts'],
        rows: [
          ['vt_session', 'Keeps you signed in to the dashboard', '2 weeks'],
          ['vt_consent', 'Remembers your cookie choices', '1 year'],
          ['vt_ref', 'Notes which page sent you to us', '30 days'],
          ['_analytics', 'Counts visits without identifying you', '13 months'],
        ],
      },
    },
    {
      id: 'managing-cookies',
      title: 'Managing cookies',
      body: 'Change your choices any time from the Cookie settings link in the footer, or clear cookies in your browser. Blocking necessary cookies will sign you out of the dashboard.',
    },
    {
      id: 'changes',
      title: 'Changes',
      body: 'We update this page whenever we add or remove a cookie, and change the date at the top.',
    },
  ],
  contactBody: 'Ask us anything about cookies or tracking on this site.',
  contactEmail: 'privacy@callanswerdesk.ai',
};
