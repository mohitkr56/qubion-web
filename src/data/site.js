// ============================================================
//  SAARA TEXT YAHAN HAI. Website badalni ho to sirf is file ko edit karo.
// ============================================================

export const site = {
  name: 'QUBION Technology',
  tagline: 'Websites and software that help small businesses grow.',

  // TODO 1: apna WhatsApp number likho: country code ke saath, bina + ya space ke.
  // Example: '919876543210'
  whatsapp: '919832262856',
  // TODO 2: ye number visitors ko dikhega
  phoneDisplay: '+91 9126116119',
  // TODO 3: apna email aur shehar
  email: 'anandsaha6088@gmail.com',
  city: 'Bnegaluru, India',

  year: 2026,
}

export const services = [
  {
    title: 'Business websites',
    text: 'A fast, mobile-friendly website for your shop, clinic, classes or service, with a WhatsApp button so customers can reach you in one tap.',
    points: ['Home, services, gallery and contact pages', 'Google-friendly setup', 'Live within days'],
  },
  {
    title: 'Custom software',
    text: 'Billing, booking, orders or a dashboard built around how your business actually works, using Java, Spring Boot and React.',
    points: ['Login and user roles', 'Reports and records', 'Grows as you grow'],
  },
  {
    title: 'Java full stack training',
    text: 'Learn Core Java, Spring Boot, React and SQL by building a real project, with a teacher who has trained students before.',
    points: ['Project-based learning', 'Interview preparation', 'Small batches'],
  },
  {
    title: 'Online presence setup',
    text: 'We set up your Google Business Profile, WhatsApp catalog and basic search settings so local customers can find you.',
    points: ['Google Maps listing', 'WhatsApp Business setup', 'Basic SEO'],
  },
]

// state: 'build' = amber, otherwise normal
export const products = [
  {
    name: 'QUBION Edu',
    status: 'Building now',
    state: 'build',
    text: 'A platform for independent teachers: courses, daily MCQs, test series and payments in one branded space.',
  },
  {
    name: 'QUBION Business',
    status: 'Next',
    state: 'next',
    text: 'Billing, inventory and customer credit for small shops and traders.',
  },
  {
    name: 'QUBION Labs',
    status: 'Later',
    state: 'later',
    text: 'AI tools and new product experiments that may become the next product.',
  },
]

export const steps = [
  { title: 'Talk', text: 'Tell us what your business needs on WhatsApp. No cost for the first call.' },
  { title: 'Plan', text: 'We agree on pages, features, timeline and price before any work starts.' },
  { title: 'Build', text: 'You see progress early and can ask for changes as we go.' },
  { title: 'Launch', text: 'Your site goes live, and we stay available for updates and support.' },
]
