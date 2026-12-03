// English page content (served at /). The Urdu page (/ur) reads content.ur.js, which has the same shape:
// change a fact in one file and make the same change in the other.
// Lists are small arrays; the comment above each one gives the column order.
// Photos are [file in /public, description for screen readers]; set one to null to hide it.
// Icon names refer to the set in components/Icon.js.

const booking = 'Assalam-o-Alaikum Dr. Shaukat Hussain, I would like to book a consultation.';

export const site = {
  home: '/',
  name: 'Dr. Shaukat Hussain',
  title: 'Consultant Physician (Homeo)',
  initials: 'SH',
  avatar: '/images/dr-shaukat-hussain-avatar.jpg', // round headshot in the header, menu and footer; null shows the initials
  photo: ['/images/dr-shaukat-hussain.jpg', 'Dr. Shaukat Hussain at his desk'], // null shows an "SH" monogram instead
  clinic: 'Care Well Clinic',
  city: 'Lahore',
  address: ['22 Ali Block, Awan Town', 'Multan Road, Lahore, Pakistan'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=22+Ali+Block%2C+Awan+Town%2C+Multan+Road%2C+Lahore%2C+Pakistan',
  whatsapp: `https://wa.me/923004219345?text=${encodeURIComponent(booking)}`, // opens WhatsApp with the booking message typed
  phone: '0300 4219345',
  phoneHref: 'tel:+923004219345',
  mapEmbed: 'https://maps.google.com/maps?q=22+Ali+Block,+Awan+Town,+Multan+Road,+Lahore,+Pakistan&z=15&output=embed',
  disclaimer: 'Information on this site is educational and does not replace individual medical advice.',
};

// Buttons, menus and other interface labels; {network} is replaced with the social network's name.
export const ui = {
  switchTo: { label: 'اردو', lang: 'ur', href: '/ur', title: 'اردو میں پڑھیں' },
  skip: 'Skip to content',
  whatsapp: 'WhatsApp',
  messageWhatsApp: 'Message on WhatsApp',
  chatWhatsApp: 'Chat on WhatsApp',
  call: 'Call',
  callNow: 'Call now',
  viewJourney: 'View the journey',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menu: 'Menu',
  mainNav: 'Main',
  sectionsNav: 'Sections',
  footerNav: 'Footer',
  clinic: 'Clinic',
  phone: 'Phone',
  getDirections: 'Get directions',
  mapTitle: 'Map showing Care Well Clinic, Lahore',
  follow: 'Follow Care Well',
  onSocial: 'Care Well on {network}',
  explore: 'Explore',
  visit: 'Visit',
  contact: 'Contact',
  comma: ', ',
};

// [network, link, icon]
export const socials = [
  ['Instagram', 'https://www.instagram.com/carewellmedia/', 'instagram'],
  ['YouTube', 'https://www.youtube.com/@CareWell-media', 'youtube'],
  ['Facebook', 'https://www.facebook.com/share/1CE2X6qrCF/', 'facebook'],
  ['TikTok', 'https://www.tiktok.com/@care.well.media', 'tiktok'],
  ['X', 'https://x.com/CAREWELLMEDIA', 'x'],
];

// [label, section link]
export const nav = [['About', '/#about'], ['Journey', '/#journey'], ['Education', '/#education'], ['Focus', '/#focus'], ['Research', '/#research'], ['Care Well', '/#carewell'], ['Contact', '/#contact']];

export const hero = {
  kicker: 'Dr. Shaukat Hussain · Consultant Physician (Homeo)',
  title: 'A research-minded journey',
  accent: 'from science to healthcare',
  lead: 'A multidisciplinary professional background spanning international scientific business, research-sector support, academic teaching, healthcare education and homeopathic clinical practice.',
  tags: ['Chronic case consultation', 'Health education', 'Research and clinical learning'],
  // [label, text, icon] for the card overlapping the bottom of the portrait
  badge: ['Qualifications', 'PGD (TCM) · BHMS · DHMS · FTJ', 'graduation-cap'],
};

// phrases in the moving strip under the hero
export const marquee = ['Chronic case consultation', 'Health education', 'Research and clinical learning', 'Homeopathy', 'Herbal, Unani & traditional medicine', 'Patient education', 'Care Well Clinic · Lahore'];

export const about = {
  title: 'About Dr. Shaukat Hussain',
  photo: ['/images/consultation.jpg', 'Dr. Shaukat Hussain in consultation with a patient'],
  lead: 'Dr. Shaukat Hussain has a multidisciplinary professional background spanning international scientific business, research-sector support, academic teaching, healthcare education and homeopathic clinical practice.',
  text: [
    'His professional journey reflects sustained interest in scientific inquiry, responsible clinical observation and the wider role of health education.',
    'Current work focuses on chronic case consultation, patient education, structured clinical observation and international professional collaboration through the wider Care Well mission.',
  ],
};

export const why = {
  title: 'Why healthcare? Why this field?',
  text: [
    'The decision to enter natural, traditional and complementary healthcare grew gradually from scientific curiosity, research experience, historical study and practical observation.',
    'The long history of medicinal plants, together with the prolonged course and quality-of-life challenges of chronic conditions, encouraged further study of additional healthcare perspectives.',
    'The continuing aim is to understand health problems, keep learning and explore practical, responsible and accessible approaches that may support better health and quality of life.',
  ],
};

export const journey = {
  title: 'Professional journey',
  steps: [
    'International import, supply and distribution work began from 1998, with Standard Equipment Company established in 2000.',
    'Scientific and research-related business experience in laboratory equipment, research materials and scientific consumables.',
    'Worked with universities, laboratories, research organizations, scientists, PhD scholars and technical professionals.',
    'Experience across agricultural, animal, poultry, dairy, wildlife, food and health sciences.',
    'International professional communication and supplier coordination with organisations across Europe and Asia.',
    'Formal education in Herbal and Unani Medicine, followed by Homeopathic education and two years teaching Physiology and Medicine at a Homeopathic Medical College.',
    'Clinical practice focused on chronic case consultation, follow-up and patient education.',
    'Development of Care Well as a healthcare, education, community, welfare and sustainable-initiative platform.',
  ],
};

export const education = {
  title: 'Education & teaching',
  // [qualification, institution, year]
  degrees: [
    ['PGD (TCM)', 'The Islamia University of Bahawalpur (IUB)', '2023–2024'],
    ['BHMS', 'Abbottabad University of Science & Technology (AUST)', '2022'],
    ['DHMS', 'RHMP', '2020'],
    ['FTJ', 'Herbal Unani Medicine', '2018'],
  ],
  teaching: {
    title: 'Lecturer, Physiology & Medicine',
    text: 'Homeopathic Medical College. Two years of teaching, contributing to the education and professional development of homeopathic medical students.',
  },
};

export const travel = {
  title: 'International exposure',
  // [country, details, year]
  visits: [
    ['Germany', 'Cologne, professional visit', '2006'],
    ['Türkiye', 'Professional visit', '2007'],
    ['South Korea', 'Seoul, professional visit', '2011'],
  ],
  alsoLabel: 'Also documented',
  also: ['France', 'Belgium', 'Thailand', 'Hong Kong', 'United Arab Emirates', 'Saudi Arabia'],
};

// [number, label] for the count-up strip under About; the numbers are worked out from the facts above
// so they stay in step (the years count up automatically each January). Confirm them with the client.
export const stats = [
  [new Date().getFullYear() - 1998, 'Years of professional work, since 1998'],
  [education.degrees.length, 'Qualifications'],
  [travel.visits.length + travel.also.length, 'Countries & regions'],
  [2, 'Years teaching Physiology & Medicine'],
];

export const focus = {
  title: 'Clinical practice & areas of focus',
  lead: 'Areas of professional consultation, clinical experience and health education.',
  areas: ['Chronic case consultation', 'Digestive and gastrointestinal health', 'ENT, allergy and sinus concerns', 'Metabolic and lifestyle-related health', 'Renal, urinary and stone-related awareness', 'Respiratory, musculoskeletal and skin concerns'],
  note: 'This portfolio separates professional experience and clinical approach from documented patient outcomes. Case studies and testimonials are shared only with patient consent and privacy protection. Complementary care does not replace standard diagnosis, urgent assessment, evidence-based treatment or specialist referral.',
};

export const approach = {
  quote: 'Research-minded. Practical. Patient-focused.',
  text: "Each case is approached with attention to the person's history, presenting concerns, individual circumstances and ongoing response. Continuous learning, appropriate evaluation and responsible referral are part of careful practice.",
};

export const research = {
  title: 'Research & continuous learning',
  lead: 'Health and healing examined through cross-disciplinary, comparative and evidence-aware perspectives. Traditional knowledge, clinical observation, research hypotheses and scientifically supported evidence are kept distinct.',
  // [topic, description]
  topics: [
    ['Homeopathy', 'Individualized approaches and the principle of similarity.'],
    ['Herbal, Unani & traditional medicine', 'Traditional therapeutic principles, medicinal plants and contemporary interpretation.'],
    ['Traditional Chinese Medicine', 'Postgraduate study, including acupuncture-related learning; TCM herbal prescribing is not represented as a current practice area.'],
    ['Prophetic Medicine ﷺ', 'Health practices and foods reported in Islamic sources, distinguishing source, interpretation and modern application.'],
    ['Hijama / Cupping', 'Traditional practice and contemporary clinical applications.'],
    ['Apitherapy', 'Honey and other bee-derived products in therapeutic and wellness contexts.'],
    ['Nutrition, lifestyle & natural products', 'Their relationship with health and chronic conditions.'],
    ['Clinical observation', 'Structured learning from anonymised histories, relevant investigations, follow-up and documented outcomes.'],
  ],
  note: 'Each interest is examined within its own conceptual framework and is not assumed equivalent to another. Research interests are not clinical evidence or professional qualification. Observed outcomes are not presented as independently established or guaranteed.',
};

export const knowledge = {
  title: 'Health education & knowledge centre',
  // [topic, icon]
  topics: [
    ['Health Awareness', 'heart-pulse'],
    ['Chronic Disease Education', 'activity'],
    ['Homeopathic Education', 'graduation-cap'],
    ['Herbal & Traditional Medicine', 'leaf'],
    ['Urdu Health Education', 'languages'],
    ['Research & Clinical Learning', 'microscope'],
    ['Articles & Videos', 'newspaper'],
    ['Frequently Asked Questions', 'circle-help'],
  ],
};

export const recognition = {
  title: 'Professional recognition',
  award: { title: 'First Prize', text: 'Beaks & Wings Birds Show, Islamabad, 2008.' },
  text: 'Appreciation from government, research, livestock, nutrition and professional institutions. A certificate gallery will be added after document verification.',
};

export const careWell = {
  title: 'Care Well',
  photo: ['/images/care-well-clinic.jpg', 'Dr. Shaukat Hussain at Care Well Homeopathic Clinic'],
  lead: 'The umbrella platform for healthcare, education, knowledge-sharing, community and welfare initiatives, wellness, research-oriented learning and responsible commercial activities. Care Well Clinic is one part of this wider mission.',
  // [pillar, description, icon]
  pillars: [
    ['Care Well Clinic', 'Chronic case consultation, follow-up and patient education.', 'stethoscope'],
    ['Education & Knowledge', 'Health education, articles, videos and learning resources.', 'book-open'],
    ['Community & Welfare', 'Service-oriented and humanitarian activities.', 'hand-heart'],
    ['Wellness & Future Projects', 'Responsible wellness initiatives in development.', 'sprout'],
    ['Products & Online Store', 'Care Well-branded products and future e-commerce.', 'shopping-bag'],
    ['Business & Commercial', 'Responsible activities intended to support the wider Care Well mission sustainably.', 'briefcase'],
  ],
  url: '', // TODO: Care Well main website; the button below the pillars appears once this is set
  cta: 'Visit the Care Well website',
};

export const consultation = {
  title: 'International consultation',
  text: 'An international collaboration and online consultation pathway is intended to support professional knowledge exchange and patients in Pakistan and, progressively, international audiences, in English and Urdu, with more languages to follow.',
};

export const contact = {
  title: 'Contact',
  focus: 'Professional focus: chronic case consultation.',
};
