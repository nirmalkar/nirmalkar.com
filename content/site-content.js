// First version of the site's content, copied word for word from the design.
// `npm run content:import` loads it into Contentful. After that, edit the text
// in Contentful: the site reads from there, not from this file.

const projects = [
  {
    key: 'bytescript',
    name: 'ByteScript',
    summary:
      'Developers learn together here, with coding challenges and real-time peer programming.',
    stack: 'React, Next.js, TypeScript, Node.js, WebRTC',
    featured: true,
  },
  {
    key: 'peccu',
    name: 'Peccu',
    summary:
      'An AI speaking coach that listens, scores how you speak and shows you what to fix next.',
    stack: 'Next.js, TypeScript, FastAPI, MySQL, Whisper',
    featured: true,
    linkText: 'See how I built it',
    linkUrl: '/peccu/',
  },
  {
    key: 'unigy',
    name: 'Unigy Softclient',
    shortName: 'Unigy',
    company: 'IPC Systems',
    summary: 'Secure real-time calling for financial traders',
  },
  {
    key: 'eject-x',
    name: 'Eject-X',
    company: 'Körber Pharma',
    summary: 'The APIs behind an AI that finds faulty vials',
  },
  {
    key: 'sv-observer',
    name: 'SV-Observer',
    company: 'Körber Pharma',
    summary: 'The control app for vial inspection machines',
  },
  {
    key: 'byjus-math',
    name: "BYJU'S Math",
    company: "BYJU'S FutureSchool",
    summary: 'Animated maths lessons with a points system',
  },
  {
    key: 'tr-vesta',
    name: 'TR-Vesta',
    company: 'WhiteHat Jr',
    summary: 'Assessments for hiring and training teachers',
  },
  {
    key: 'peoplebox',
    name: 'Peoplebox',
    company: 'HR software',
    summary: 'Live staff survey and company goal dashboards',
  },
];

const jobs = [
  {
    key: 'sequifi',
    company: 'Sequifi',
    role: 'Senior Software Engineer',
    dates: '2026 to now',
    current: true,
    summary:
      'I own payroll and admin features end to end, including the checks that stop a half-finished payroll going out. I also work on the partner API that connects CRMs and payroll tools, made the front end up to 30% faster, and use PostHog and New Relic to find and fix problems in production. I lead front-end code review for a team of seven.',
  },
  {
    key: 'ipc-systems',
    company: 'IPC Systems',
    role: 'Senior Software Engineer, via Tech Mahindra',
    dates: '2024–2025',
    summary:
      'I built real-time voice and data features for Unigy Softclient, the OpenFin desktop app financial traders use for secure calls. That included the directory where they save, search and call contacts. I also worked through requirements with clients and guided junior engineers.',
    projects: ['unigy'],
  },
  {
    key: 'korber-pharma',
    company: 'Körber Pharma',
    role: 'Software Engineer',
    dates: '2022–2024',
    summary:
      'I built full-stack features for SV-Observer, the web app operators use to control vial inspection machines. For Eject-X, which uses AI to spot faulty vials, I built the APIs, data models and live data pipelines from the machines. I also spent a month in Germany working with the team on site.',
    projects: ['sv-observer', 'eject-x'],
  },
  {
    key: 'whitehat-jr-byjus',
    company: "WhiteHat Jr and BYJU'S",
    role: 'Software Engineer',
    dates: '2021–2022',
    summary:
      "For BYJU'S Math, I built lessons with videos, exercises, points and animations for grades 4 to 8. For TR-Vesta, the teacher hiring platform, I added assessments and translations across the front end and back end. I also took the busy sign-up page above 90 on Lighthouse.",
    projects: ['byjus-math', 'tr-vesta'],
  },
  {
    key: 'peoplebox',
    company: 'Peoplebox',
    role: 'Software Engineer',
    dates: '2019–2021',
    summary:
      'I built live dashboards for staff surveys and the screens companies use to set goals, in React and D3. I also built a component library shared by the goals, performance review and analytics tools.',
  },
];

const skills = [
  {
    key: 'front-end',
    title: 'Front end',
    summary: 'Screens that stay clear when the product gets complicated.',
    tools: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'D3.js'],
    projects: ['bytescript', 'peccu', 'peoplebox'],
  },
  {
    key: 'ai',
    title: 'AI',
    summary: 'Speech and language models inside a real product.',
    tools: ['Whisper', 'wav2vec2', 'Ollama', 'Claude Code'],
    projects: ['peccu'],
    highlighted: true,
  },
  {
    key: 'back-end',
    title: 'Back end',
    summary: 'APIs, data models and the rules behind them.',
    tools: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'gRPC'],
    projects: ['peccu', 'eject-x', 'sv-observer'],
  },
  {
    key: 'real-time-desktop',
    title: 'Real time and desktop',
    summary: 'Live voice and data, in the browser and in desktop apps.',
    tools: ['WebRTC', 'WebSockets', 'Electron', 'OpenFin'],
    projects: ['unigy', 'bytescript'],
  },
  {
    key: 'getting-it-live',
    title: 'Getting it live',
    summary: 'Automated builds, running in the cloud.',
    tools: [
      'AWS Lambda',
      'API Gateway',
      'GitHub Actions',
      'Docker',
      'Google Cloud',
    ],
    usedAt: 'Used at **Sequifi** and in **Peccu**',
  },
  {
    key: 'testing-monitoring',
    title: 'Testing and monitoring',
    summary: 'Catching problems before release, and spotting them after.',
    tools: ['Jest', 'PostHog', 'New Relic', 'Datadog'],
    usedAt: 'Used at **Sequifi, IPC Systems and Körber Pharma**',
  },
];

const homePage = {
  key: 'home',
  metaTitle: 'Hemant Nirmalkar, senior full-stack engineer',
  metaDescription:
    "Senior full-stack engineer in Bengaluru. See my projects, where I've worked and how to get in touch.",
  heading: "I'm Hemant.\nI build software that feels great to use.",
  intro:
    "Senior full-stack engineer in Bengaluru. I've worked on AI coaching, payroll, trading calls and medicine inspection, from the screens people see to the systems behind them.",
  experienceHeading: "Where I've worked",
  skillsHeading: 'What I work with',
  aboutHeading: 'About me',
  about:
    "I'm a full-stack engineer who likes seeing a product through, from the first conversation to looking after it once people use it. Most of my work is in React, TypeScript and Node.js.\n\nOutside my job I build my own products. Right now that's mostly Peccu, an AI speaking coach.",
  portrait: {
    file: 'hemant.jpg',
    type: 'image/jpeg',
    title: 'Hemant Nirmalkar portrait',
    alt: 'Hemant smiling, in glasses and a brown short-sleeved shirt',
  },
  facts: {
    items: [
      { label: 'Based in', value: 'Bengaluru, India' },
      { label: 'Experience', value: 'More than six years' },
      { label: 'Now', value: 'Senior Software Engineer at Sequifi' },
      { label: 'My own products', value: 'Peccu and ByteScript' },
    ],
  },
  contactHeading: "Let's build something together.",
  contactText:
    "Tell me about the project or the role. I'd love to hear about it.",
};

const caseStudy = {
  key: 'peccu',
  metaTitle: 'Peccu: how I built it | Hemant Nirmalkar',
  metaDescription:
    'How I designed and built Peccu, an AI coach that listens to how you speak.',
  project: 'peccu',
  heading: 'An AI coach that listens to how you speak.',
  intro:
    'You record yourself. Peccu scores how you sounded, tells you what to fix, and remembers it for next time. I designed and built all of it.',
  productUrl: 'https://peccu.app',
  assessmentUrl: 'https://peccu.app/voice-assessment',
  productImage: {
    file: 'peccu-home.png',
    type: 'image/png',
    title: 'Peccu home page',
    alt: "Peccu's home page, with a sample pronunciation report scoring clarity, pace and tricky sounds",
  },
  facts: {
    items: [
      { label: 'My part', value: 'Design, front end, back end and billing' },
      {
        label: 'Built with',
        value: 'Next.js, TypeScript, FastAPI, MySQL, Redis',
      },
      { label: 'AI', value: 'Whisper, wav2vec2 and a self-hosted LLM' },
      { label: 'Status', value: 'Live at peccu.app' },
    ],
  },
  loopHeading: 'Every practice runs the same loop',
  loopSteps: {
    items: [
      {
        art: 'record',
        title: 'Record',
        text: 'You read a passage, repeat a tongue twister, or talk freely.',
      },
      {
        art: 'score',
        title: 'Score',
        text: 'Whisper works out what you said. Code measures how you said it: pitch, pace, pauses, volume and filler words.',
      },
      {
        art: 'explain',
        title: 'Explain',
        text: 'You get a score, plus the one thing most worth fixing next, in plain words.',
      },
      {
        art: 'improve',
        title: 'Improve',
        text: 'The words and sounds you miss come back in later practice until you get them right.',
      },
    ],
  },
  problemHeading: "The hard part: AI kept hiding people's mistakes",
  problem:
    'Speech-to-text is built to understand people, so it quietly fixes what they get wrong. If you say "wictory", it writes "victory". For a pronunciation coach, that\'s the one thing you needed to hear.\n\nI tried scoring the raw audio with a second model. It missed the same mistake.\n\nWhat worked was asking a smaller question. Instead of "what did they say?", Peccu asks "was it this word or that one?" With only two choices, the AI has nothing to correct.',
  trialHeading: 'Try it before you sign up',
  trial:
    'Speaking into an app takes some trust. So the free assessment needs no account or email, and the recording is deleted as soon as the analysis finishes.\n\nYou read one passage aloud and see how you did on pace, pausing, pronunciation and fluency.',
  trialImage: {
    file: 'peccu-assessment.png',
    type: 'image/png',
    title: 'Peccu voice assessment',
    alt: "Peccu's free voice assessment, showing a sample speech pace of 138 words per minute",
  },
  choicesHeading: "Three choices I'd make again",
  choices: {
    items: [
      {
        title: 'Measure the voice with code, not a chatbot',
        text: "Delivery scores come straight from the audio, so the same recording always gets the same result. The language model only helps with the words. If it's offline, scoring still works and built-in advice takes over.",
      },
      {
        title: 'Say nothing when unsure',
        text: 'Telling someone they got a word wrong when they said it perfectly is worse than missing a mistake. So Peccu only flags a sound when the evidence is strong.',
      },
      {
        title: 'Never charge for a failed run',
        text: "Credits are taken before a recording is scored and returned if anything goes wrong. Two requests can't spend the same credit, and a payment that arrives twice only counts once.",
      },
    ],
  },
  closingHeading: 'Hear how you sound.',
};

module.exports = { projects, jobs, skills, homePage, caseStudy };
