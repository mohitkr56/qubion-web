// ============================================================
//  SAARA TEXT YAHAN HAI. Website badalni ho to sirf is file ko edit karo.
// ============================================================

export const site = {
  name: 'QUBION Technology',
  tagline: 'Learn Java step by step. Free lectures, notes and practice.',

  // Example: '919876543210'
  whatsapp: '918436990394',
  authProviders: {
    google: true,
    github: true,
    linkedin: false,
    email: true,
  },
  giscus: {
    repo: '',
    repoId: '',
    category: '',
    categoryId: '',
  },
  telegram: '',
  phoneDisplay: '+91 84369 90394',
  email: 'anandsaha6066@gmail.com',
  city: 'Bengaluru, India',
}

export const eduHero = {
  headline: 'Learn. Practise. Get ready.',
  subtext: 'Free Java practice with clear explanations, alongside a planned Java learning program.',
  primaryButton: { text: 'Start free practice', href: '/edu/daily-mcqs' },
  secondaryButton: { text: 'View the program', href: '/edu/courses' },
}

export const eduHowItWorks = {
  heading: 'How you learn',
  steps: [
    { number: '1', title: 'Explore the Java program' },
    { number: '2', title: 'Start with free topic summaries' },
    { number: '3', title: 'Watch lectures as they are added' },
    { number: '4', title: 'Practise with MCQs and explanations' },
    { number: '5', title: 'Track your progress in My progress' },
  ],
}

export const eduFaq = {
  heading: 'Frequently asked questions',
  items: [
    {
      question: 'Who is this course for?',
      answer: 'Beginners who want to build Java skills step by step.',
    },
    {
      question: 'Do I need coding experience?',
      answer: 'No prior coding experience is needed to explore the free topics.',
    },
    {
      question: 'Is daily practice free?',
      answer: 'The Java practice questions currently available are free.',
    },
    {
      question: 'Are lectures and notes free?',
      answer: 'Free topic summaries are available. Lecture videos and notes are being added.',
    },
    {
      question: 'What does the Java program cover?',
      answer: 'QUBION Trainer has two planned pathways: the Java Developer Program covers Java foundations, databases, developer tools, Spring Boot and REST, and project practice; the Software Testing Program covers manual testing, test design, MySQL, TypeScript basics, browser automation with Selenium, and project practice. Some topics in both programs are free to explore.',
    },
    {
      question: 'Will there be live doubt sessions?',
      answer: 'Details will be shared when it opens.',
    },
    {
      question: 'When will the subscription open?',
      answer: 'Details will be shared when it opens.',
    },
    {
      question: 'How can I contact you?',
      answer: 'Use this link to reach QUBION Trainer:',
      link: { to: '/contact', label: 'Contact us' },
    },
  ],
}

export const educator = {
  sectionTag: 'Your educator',
  sectionHeading: 'Learn from your educator',
  name: '',
  role: '',
  bio: '',
  focus: [],
  photo: '',
  videoUrl: '',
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
    title: 'Java training',
    text: 'Explore Core Java, Spring Boot, React and SQL through planned lessons and project work.',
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

export const steps = [
  { title: 'Talk', text: 'Tell us what your business needs on WhatsApp. No cost for the first call.' },
  { title: 'Plan', text: 'We agree on pages, features, timeline and price before any work starts.' },
  { title: 'Build', text: 'You see progress early and can ask for changes as we go.' },
  { title: 'Launch', text: 'Your site goes live, and we stay available for updates and support.' },
]

export const eduSiteCopy = {
  navigation: {
    brandName: 'QUBION',
    brandLabel: 'QUBION home',
    brandSubtext: 'Technology',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Trainer', to: '/trainer' },
      { label: 'Teaching', to: '/teaching' },
      { label: 'Books', to: '/books' },
      { label: 'Business', to: '/business' },
      { label: 'About', to: '/about' },
    ],
    menuLabel: 'Main navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    action: 'Start free practice',
    signOut: 'Sign out',
  },
  footer: {
    productStatement: 'QUBION Trainer is the Java learning division of QUBION Technology.',
    legalNotice: 'Java is a trademark of Oracle and/or its affiliates. QUBION Trainer is not affiliated with Oracle.',
  },
  whatsapp: {
    message: 'Hello QUBION Trainer, I would like to know more.',
    label: 'Chat with QUBION Trainer on WhatsApp',
    button: 'WhatsApp',
  },
  metadata: {
    home: {
      title: 'QUBION Technology | Java learning',
      description: 'Learn Java step by step with free lectures, notes and practice from QUBION Trainer.',
    },
    program: {
      title: 'QUBION Trainer | Java Developer Program',
      description: 'Explore eight planned Java Developer Program modules covering Java foundations, Spring Boot, REST, and planned project work.',
    },
    practice: {
      title: 'QUBION Trainer | Daily Java MCQ Practice',
      description: 'Practise Java with free starter MCQ sets across six subjects and review clear explanations.',
    },
    about: {
      title: 'About | QUBION Trainer',
      description: 'Learn about QUBION Trainer and its connection to QUBION Technology.',
    },
    contact: {
      title: 'Contact | QUBION Trainer',
      description: 'View QUBION contact details and available enquiry options.',
    },
    account: {
      title: 'QUBION Trainer | Learning Dashboard',
      description: 'Review your Java lecture progress, practice activity, and saved notes in this browser.',
    },
    login: {
      title: 'Log in | QUBION Trainer',
      description: 'Log in or create a QUBION Trainer account with a provider or an email login link.',
    },
    onboarding: {
      title: 'Set up your profile | QUBION Trainer',
      description: 'Choose a display name, free avatar, and learning goal for your QUBION Trainer profile.',
    },
    profile: {
      title: 'Your profile | QUBION Trainer',
      description: 'Edit your QUBION Trainer display name, avatar, and learning goal.',
    },
    notFound: {
      title: 'Page not found | QUBION Trainer',
      description: 'The page you requested could not be found. Return to QUBION Trainer home.',
    },
  },
  dashboard: {
    heading: 'Your learning dashboard',
    description: 'Your progress is saved in this browser.',
    emptyHeading: 'Start your first topic',
    emptyDescription: 'Open a free topic to begin tracking your progress.',
    startModule: 'Start with Module 01',
    stats: {
      completed: 'Lectures completed',
      progress: 'Overall progress',
      notes: 'Notes downloaded',
      plan: 'Current plan',
      streak: 'Study streak',
    },
    freePlan: 'Free',
    outOf: 'of {total} {unit}',
    overallHeading: 'Overall progress',
    ring: {
      ringAria: 'Overall progress: {completed} of {total} {unit}, {percent}%.',
      completeLabel: 'complete',
    },
    moduleProgressHeading: 'Progress by module',
    moduleProgressAria: 'Progress for {module}',
    activityHeading: 'Activity, last 7 days',
    activityDescription: 'Topics opened, completed, notes downloaded, and practice answers.',
    activity: {
      chartAria: 'Bar chart of learning activities for each of the last seven days.',
      tableCaption: 'Learning activities for each of the last seven days',
      dateColumn: 'Date',
      completedColumn: 'Activities',
    },
    noActivity: 'No activity yet. Watch your first lecture to start.',
    continueHeading: 'Continue learning',
    allTopicsComplete: 'All free topics completed',
    openModule: 'Open module',
    lecturesHeading: 'Your topics',
    lecturesDescription: 'Your free topics are grouped by module.',
    lockedTopics: '{count} more topics with subscription',
    status: {
      notStarted: 'Not started',
      opened: 'Opened',
      completed: 'Completed',
    },
    notesDownloaded: 'Notes downloaded',
    watch: 'Open topic',
    watchAria: 'Open topic: {title}',
    notes: 'Notes',
    notesAria: 'Notes: {title}',
    notesComingSoon: 'Notes coming soon',
    streakStart: 'Start today',
    streakDay: 'day',
    streakDays: 'days',
    practice: {
      heading: 'Your practice',
      attempted: 'Questions attempted',
      accuracy: 'Accuracy',
      byTopic: 'By topic',
      revise: 'Topics to revise',
      noPractice: 'No practice yet',
      startPractice: 'Start free practice',
      correctCount: '{correct} of {attempted} correct',
      accuracyAria: '{topic} accuracy',
    },
    backup: {
      heading: 'Back up your progress',
      description: 'Save a copy of your progress or restore it from a backup file.',
      download: 'Download backup',
      restore: 'Restore from backup',
      confirm: 'Replace the progress saved in this browser with this backup?',
      success: 'Your progress was restored.',
      cancelled: 'Restore cancelled. Your existing progress was kept.',
      tooLarge: 'This file is larger than 200 KB.',
      invalidFile: 'We could not read this backup file.',
    },
    planHeading: 'Your plan',
    freePlanDescription: 'Free plan: free topics and notes included.',
    subscriptionComingSoon: 'Subscription: coming soon',
    resetButton: 'Reset my progress',
    resetConfirm: 'Reset all learning progress saved in this browser?',
    markCompleted: 'Mark as completed',
    completed: 'Completed',
    markCompletedAria: 'Mark {title} as completed',
    markIncompleteAria: 'Mark {title} as not completed',
  },
  home: {
    hero: {
      eyebrow: 'QUBION Technology',
      heading: 'QUBION',
      description: 'Learn Java step by step. Free lectures, notes and practice.',
      programButton: 'Watch a free lecture',
      practiceButton: 'Start free Java practice',
      codeEditor: {
        fileName: 'JavaDeveloper.java',
        accessibleLabel: 'Java code example showing a Java developer class and learn method.',
        lines: [
          { parts: [{ text: 'public ', kind: 'keyword' }, { text: 'class ', kind: 'keyword' }, { text: 'JavaDeveloper', kind: 'type' }, { text: ' {' }] },
          { parts: [{ text: '  ' }, { text: 'void ', kind: 'keyword' }, { text: 'learn() {' }] },
          { parts: [{ text: '    ' }, { text: 'String', kind: 'type' }, { text: ' skill = ' }, { text: '"Java"', kind: 'string' }, { text: ';' }] },
          { parts: [{ text: '    ' }, { text: 'System', kind: 'type' }, { text: '.out.println(skill);' }] },
          { parts: [{ text: '  }' }] },
          { parts: [{ text: '}' }] },
        ],
      },
    },
    audience: {
      eyebrow: 'A practical place to begin',
      heading: 'Who is this for?',
      cards: [
        { icon: 'GraduationCap', title: 'College students', text: 'Build a foundation in Java alongside your studies.' },
        { icon: 'Briefcase', title: 'Freshers looking for a first job', text: 'Practise core skills while preparing for entry-level roles.' },
        { icon: 'RefreshCw', title: 'Career switchers', text: 'Start with structured Java concepts and hands-on practice.' },
        { icon: 'TrendingUp', title: 'Working professionals who want to upskill', text: 'Strengthen your skills at a pace that fits your schedule.' },
      ],
    },
    facts: {
      modulesLabel: 'Program modules',
      questionsLabel: 'Practice questions',
      topicsLabel: 'Practice topics',
      freeLabel: 'Java practice',
      freeValue: 'Free to start',
    },
    educator: {
      heading: 'Meet your educator',
      videoTitle: 'Educator introduction video',
      videoPlaceholderLabel: 'Intro video coming soon',
      videoPlaceholderAccessibleLabel: 'Educator introduction video placeholder. Intro video coming soon.',
    },
    backToTop: {
      label: 'Back to top',
    },
    highlights: {
      eyebrow: 'Why this program',
      heading: 'Learn by building a strong foundation.',
      cards: [
        { title: 'A clear learning path', text: 'Follow a clear Java learning path, from foundations to Spring Boot and REST.' },
        { title: 'Practice as you learn', text: 'Use free Java MCQ starter sets and explanations to revisit core concepts.' },
        { title: 'Practical outcomes', text: 'Explore planned project and interview-preparation topics.' },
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
      button: 'Contact QUBION Trainer',
    },
    waitingList: {
      heading: 'Join the QUBION Trainer waiting list',
      description: 'Get notified when the subscription modules open.',
      button: 'Join the waiting list',
      message: 'Hi, I want to join the QUBION Trainer waiting list for the Java Developer course.',
    },
  },
  program: {
    homeLink: 'QUBION Trainer home',
    eyebrow: 'QUBION Trainer · Java Developer Program',
    moduleFileLabel: 'Module{number}.java',
    askButton: 'Ask about the program',
    practiceButton: 'Practise Java MCQs',
    modulesHeading: 'Modules in the program',
    modulesDescription: 'A planned progression from Java foundations to Spring Boot and REST, followed by project and interview-preparation topics.',
    plannedLabel: 'Planned pathway',
    closingEyebrow: 'QUBION Trainer is building now',
    closingHeading: 'Take the next step toward a Java developer role.',
    closingDescription: 'Tell us about your Java learning goals and what support you need.',
    contactButton: 'Get in touch',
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
    productStatement: 'QUBION Trainer is a division of QUBION Technology.',
    productHeading: 'About QUBION Trainer',
  },
  contactPage: {
    tag: 'Contact',
    heading: 'Contact QUBION Technology',
    description: 'Share your learning goals or questions about either QUBION Trainer program.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    locationLabel: 'Location',
    yourName: 'Your name',
    namePlaceholder: 'Full name',
    needLabel: 'I need',
    messageLabel: 'Details (optional)',
    messagePlaceholder: 'Tell us what you would like to know about the program or practice.',
    sendButton: 'Send on WhatsApp',
    needs: ['Java Developer Program', 'Software Testing Program', 'Free Java practice', 'Something else'],
    whatsappGreeting: 'Hello QUBION Trainer, my name is {name}.',
    whatsappNeed: 'I am interested in: {need}.',
  },
  notFound: {
    heading: 'Page not found',
    description: 'The page you’re looking for doesn’t exist.',
    homeButton: 'Back to home',
  },
}
