// ============================================================
//  SAARA TEXT YAHAN HAI. Website badalni ho to sirf is file ko edit karo.
// ============================================================

export const site = {
  name: 'QUBION Technology',
  tagline: 'Websites and software that help small businesses grow.',

  // Example: '919876543210'
  whatsapp: '918436990394',
  telegram: '',
  phoneDisplay: '+91 8436990394',
  email: 'anandsaha6088@gmail.com',
  city: 'Bengaluru, India',

  year: 2026,
}

export const eduHero = {
  headline: 'Learn. Practise. Get ready.',
  subtext: 'Free daily Java practice with clear explanations, alongside a planned full-stack developer program.',
  primaryButton: { text: 'Start free practice', href: '/edu/daily-mcqs' },
  secondaryButton: { text: 'View the program', href: '/edu/courses' },
}

export const eduHowItWorks = {
  heading: 'How it works',
  steps: [
    { number: '1', title: 'Explore the Java program' },
    { number: '2', title: 'Practise daily with MCQs' },
    { number: '3', title: 'Revise with explanations' },
  ],
}

export const eduFaq = {
  heading: 'Frequently asked questions',
  items: [
    {
      question: 'Is daily practice free?',
      answer: 'The practice sets currently available are free starter sets.',
    },
    {
      question: 'What does the Java Developer Program cover?',
      answer: 'The planned program covers Java foundations, object-oriented programming, Core Java, databases, developer tools, Spring Boot and REST, frontend basics, and a capstone project with interview preparation.',
    },
    {
      question: 'Do I need to sign up?',
      answer: 'No. You can try the available starter practice sets without creating an account.',
    },
    {
      question: 'When will test series and payments be available?',
      answer: 'There is no confirmed start date. Test series and payments are planned and are not available yet.',
    },
  ],
}

export const educator = {
  sectionTag: 'Your educator',
  sectionHeading: 'Learn from your educator',
  name: 'Educator Name',
  role: 'IT educator and mentor',
  bio: 'Guiding learners through practical IT skills.',
  focus: ['Java', 'Web Development', 'React'],
  photo: '',
}

export const about = {
  name: 'Your Name',
  role: 'Founder, QUBION Technology',
  bio: 'Computer science graduate building practical Java, web development, and React learning pathways from Bengaluru.',
  points: ['IT learning experience', 'Java and React developer', 'Based in Bengaluru'],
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
    text: 'Learn Core Java, Spring Boot, React and SQL by building a real project with hands-on guidance from an experienced trainer.',
    points: ['Project-based learning', 'Interview preparation', 'Small batches'],
  },
  {
    title: 'Online presence setup',
    text: 'We set up your Google Business Profile, WhatsApp catalog and basic search settings so local customers can find you.',
    points: ['Google Maps listing', 'WhatsApp Business setup', 'Basic SEO'],
  },
]

export const packages = [
  {
    name: 'Starter website',
    description: 'A clean, mobile-friendly starting point for your business online.',
    points: ['One-page website', 'Mobile-friendly design', 'WhatsApp contact button', 'Basic search setup'],
    price: 'Starting from ₹ — (set your price)',
  },
  {
    name: 'Business website',
    description: 'A complete website to showcase your business and help customers reach you.',
    points: ['Multiple pages', 'Services and gallery sections', 'Contact form or WhatsApp enquiry', 'Google-friendly setup'],
    price: 'Starting from ₹ — (set your price)',
  },
  {
    name: 'Custom software',
    description: 'Software tailored to your business workflow, from booking to billing.',
    points: ['Custom features and workflows', 'Secure user login', 'Records and reports', 'Support for future improvements'],
    price: 'Starting from ₹ — (set your price)',
  },
]

// state: 'build' = amber, otherwise normal
export const products = [
  {
    name: 'QUBION Edu',
    status: 'Building now',
    state: 'build',
    text: 'IT career pathways, daily practice in Java, web development and React, plus planned test series and payments.',
  },
  {
    name: 'QUBION Business',
    status: 'Next',
    state: 'next',
    text: 'Billing, inventory and customer credit for small shops and traders.',
  },
  {
    name: 'QUBION Academy',
    status: 'Open for enquiries',
    state: 'next',
    text: 'Practical Java full stack training built around real projects.',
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

export const eduSiteCopy = {
  navigation: {
    brandName: 'QUBION.edu',
    brandLabel: 'QUBION.edu home',
    brandSubtext: 'by QUBION Technology',
    links: [
      { label: 'Home', fileLabel: 'Home.java', to: '/' },
      { label: 'Program', fileLabel: 'Program.java', to: '/program' },
      { label: 'Practice', fileLabel: 'Practice.java', to: '/practice' },
      { label: 'About', fileLabel: 'About.java', to: '/about' },
      { label: 'Contact', fileLabel: 'Contact.java', to: '/contact' },
    ],
    menuLabel: 'Main navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    action: 'Start free practice',
  },
  footer: {
    productStatement: 'QUBION Edu is a product of QUBION Technology.',
    legalNotice: 'Java is a trademark of Oracle and/or its affiliates. QUBION Edu is not affiliated with Oracle.',
  },
  whatsapp: {
    message: 'Hello QUBION Edu, I would like to know more.',
    label: 'Chat with QUBION Edu on WhatsApp',
    button: 'WhatsApp',
  },
  metadata: {
    home: {
      title: 'QUBION Edu | Java Developer Program',
      description: 'Explore the planned Java Developer Program and try free Java MCQ practice with clear explanations.',
    },
    program: {
      title: 'Java Developer Program | QUBION Edu',
      description: 'Explore eight planned Java Developer Program modules, from Java foundations to a full-stack capstone.',
    },
    practice: {
      title: 'Daily Java MCQ Practice | QUBION Edu',
      description: 'Practise Java with free starter MCQ sets across six subjects and review clear explanations.',
    },
    about: {
      title: 'About | QUBION Edu',
      description: 'Meet the educator behind QUBION Edu and learn about its connection to QUBION Technology.',
    },
    contact: {
      title: 'Contact | QUBION Edu',
      description: 'Contact QUBION Edu by phone, email, or WhatsApp about Java learning and practice.',
    },
    notFound: {
      title: 'Page not found | QUBION Edu',
      description: 'The page you requested could not be found. Return to QUBION Edu home.',
    },
  },
  home: {
    hero: {
      eyebrow: 'QUBION Edu · Java Developer Program',
      heading: 'Become a Java Developer.',
      description: 'Explore a planned Java Developer Program and practise with free Java question sets.',
      programButton: 'Explore the program',
      practiceButton: 'Start free practice',
      codeEditor: {
        fileName: 'JavaDeveloper.java',
        accessibleLabel: 'Java code example showing a Java developer class and learn method.',
        lines: [
          { parts: [{ text: 'public ', kind: 'keyword' }, { text: 'class ', kind: 'keyword' }, { text: 'JavaDeveloper', kind: 'type' }, { text: ' {' }] },
          { parts: [{ text: '  ' }, { text: '@SuppressWarnings', kind: 'annotation' }, { text: '(' }, { text: '"unused"', kind: 'string' }, { text: ')' }] },
          { parts: [{ text: '  ' }, { text: 'void ', kind: 'keyword' }, { text: 'learn() {' }] },
          { parts: [{ text: '    ' }, { text: 'String', kind: 'type' }, { text: ' skill = ' }, { text: '"Java"', kind: 'string' }, { text: ';' }] },
          { parts: [{ text: '    ' }, { text: 'System', kind: 'type' }, { text: '.out.println(skill);' }] },
          { parts: [{ text: '  }' }] },
          { parts: [{ text: '}' }] },
        ],
      },
    },
    highlights: {
      eyebrow: 'Why this program',
      heading: 'Learn by building a strong foundation.',
      cards: [
        { title: 'A clear learning path', text: 'Move from Java foundations through backend, frontend, and a full-stack capstone.' },
        { title: 'Practice as you learn', text: 'Use free Java MCQ starter sets and explanations to revisit core concepts.' },
        { title: 'Practical outcomes', text: 'Build project skills and prepare for developer interviews along the way.' },
      ],
    },
    modules: {
      eyebrow: 'Program preview',
      heading: 'Eight modules, one practical pathway.',
      description: 'Preview the planned Java Developer Program from foundational concepts to project and interview preparation.',
      button: 'See full program',
    },
    practice: {
      eyebrow: 'Free starter practice',
      heading: 'Put Java concepts into practice.',
      description: 'Try a short subject-based MCQ set, check your answers, and review explanations at your own pace.',
      button: 'Start practice',
    },
    closing: {
      eyebrow: 'Take the next step',
      heading: 'Ready to explore Java development?',
      description: 'See the planned program or get in touch with your questions about learning Java.',
      button: 'Contact QUBION Edu',
    },
  },
  program: {
    homeLink: 'QUBION Edu home',
    eyebrow: 'QUBION Edu · Java Developer Program',
    moduleFileLabel: 'Module{number}.java',
    askButton: 'Ask about the program',
    practiceButton: 'Practise Java MCQs',
    modulesHeading: 'Modules in the program',
    modulesDescription: 'A planned progression from Java foundations through a full-stack capstone and interview preparation.',
    plannedLabel: 'Planned pathway',
    closingEyebrow: 'QUBION Edu is building now',
    closingHeading: 'Take the next step toward a Java developer role.',
    closingDescription: 'Tell us about your Java learning goals and what support you need.',
    contactButton: 'Get in touch',
  },
  practicePage: {
    eyebrow: 'Free Java starter sets',
    heading: 'Daily Java practice',
    description: 'Choose a subject, answer a short set of questions, and review explanations as you practise.',
  },
  practiceUI: {
    eyebrow: 'A short practice session',
    heading: 'Choose a Java subject to practise',
    description: 'Practise Java programming with a short MCQ set and clear explanations for every answer.',
    chooseSubject: 'Choose a subject',
    subjectWise: 'Subject-wise practice',
    subjectGroupLabel: '{track} subjects',
    subjectCountLabel: '{count} MCQs · Practice set',
    practiceLabel: 'practice',
    mcqs: 'MCQs',
    practiceSet: 'Practice set',
    dailyStreak: 'Daily streak',
    day: 'day',
    days: 'days',
    lastScores: 'Last 5 scores',
    noCompletedSets: 'No completed sets yet.',
    explorePathway: 'Explore this pathway',
    setComplete: 'Set complete',
    scoreHeading: 'Your {subject} score',
    perfectResult: 'Excellent work. You answered every question correctly.',
    reviewResult: 'Review the explanations, then try the set again to reinforce what you learned.',
    tryAgain: 'Try this set again',
    questionProgress: 'Question {current} of {total}',
    correctCount: '{score} correct',
    progressLabel: 'Practice progress',
    correctFeedback: 'That’s right.',
    incorrectFeedback: 'Not quite — review the concept.',
    passLabel: 'PASS',
    failLabel: 'FAIL',
    showResult: 'See your result',
    nextQuestion: 'Next question',
    checkAnswer: 'Check answer',
    practiceNote: 'Free starter practice set · Use the explanations to review Java programming concepts.',
  },
  aboutPage: {
    productStatement: 'QUBION Edu is a product of QUBION Technology.',
    productHeading: 'About QUBION Edu',
  },
  contactPage: {
    tag: 'Contact',
    heading: 'Tell us what you need. We reply on WhatsApp.',
    description: 'Share your Java learning goals or questions, and we will get back to you on WhatsApp.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    locationLabel: 'Location',
    yourName: 'Your name',
    namePlaceholder: 'Full name',
    needLabel: 'I need',
    messageLabel: 'Details (optional)',
    messagePlaceholder: 'Tell us what you would like to know about the program or practice.',
    sendButton: 'Send on WhatsApp',
    needs: ['Java Developer Program', 'Free Java practice', 'Something else'],
    whatsappGreeting: 'Hello QUBION Edu, my name is {name}.',
    whatsappNeed: 'I am interested in: {need}.',
  },
  notFound: {
    heading: 'Page not found',
    description: 'The page you’re looking for doesn’t exist.',
    homeButton: 'Back to home',
  },
}
