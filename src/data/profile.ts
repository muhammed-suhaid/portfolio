// PROFILE — your name, role, story, services, hobbies and links.
// Edit the text between the quotes. Used by: Hero, About, Services, Hobbies, Contact, Footer.

export const profile = {
  name: 'Muhammed Suhaid Bin Sideequ',
  // Hero intro: "Hi, I'm <name>." then the headline; the accent part is in the italic serif.
  hero: {
    name: 'Suhaid',
    headline: 'I build mobile apps',
    accent: 'people actually use.',
    intro: 'Software Developer at Pomodore Software Solutions LLP. I build Flutter mobile apps and React web frontends. I shipped VScope to the Google Play Store and maintain the Pomodore apps, with real-time chat over SignalR.',
    // eye-catching highlight tags under the intro
    tags: ['Live on Google Play', 'Flutter · Dart', 'React', 'Real-time chat with SignalR', '15+ projects built'],
  },
  firstName: 'Suhaid',
  role: 'Software Developer',
  email: 'muhammedsuhaid3@gmail.com',
  phone: '+91 989 575 7238', // also on WhatsApp
  whatsapp: 'https://wa.me/919895757238',
  linkedin: 'https://www.linkedin.com/in/suhaid/',
  github: 'https://github.com/muhammed-suhaid',
  resume: 'Muhammed-Suhaid-Bin-Sideequ-Resume.pdf',
  photo: 'photo.webp',

  // Projects built, shown in the at-a-glance numbers (not all are on this site)
  personalProjects: '15+',

  // At-a-glance facts shown under the hero (label, value)
  facts: [
    ['Role', 'Software Developer'],
    ['Now at', 'Pomodore Software Solutions LLP'],
    ['Focus', 'Flutter mobile apps · React web'],
    ['Education', 'MCA, FISAT'],
    ['Based in', 'Kozhikode, Kerala'],
  ] as [string, string][],

  // Education, shown next to the story (most recent first)
  education: [
    { degree: 'Master of Computer Applications', place: 'Federal Institute of Science and Technology, Angamaly, Kerala', when: 'Aug 2024 – May 2026', score: '82.6%' },
    { degree: 'Bachelor of Computer Applications', place: 'College of Applied Science IHRD, Kozhikode, Kerala', when: 'Nov 2021 – Mar 2024', score: '73.8%' },
  ],

  // Story: each string animates in as its own line.
  story: [
    'When I started my internship as a Flutter developer, something clicked for me. I wasn’t just writing code, I could build an app, run it on my own phone, and actually experience what I had created, just like using apps such as WhatsApp or Instagram.',
    'That feeling made me genuinely interested in mobile development. Since then, Flutter has become more than just a career path for me, it’s something I’m passionate about.',
    'My dream is to keep improving as a developer, build products that people actually need, and turn ideas into real experiences through technology.',
  ],

  // "What I can do" — numbered list
  services: [
    { title: 'Cross-platform mobile apps', detail: 'Flutter, BLoC, Firebase, Local Storage' },
    { title: 'React web frontends', detail: 'React, HTML, CSS, JavaScript' },
    { title: 'Backend', detail: 'Python, FastAPI' },
    { title: 'AI features', detail: 'AI-powered experiences' },
  ],

  // "Beyond code" cards
  hobbies: [
    { title: 'Creating apps', note: 'Side projects that scratch my own itch.' },
    { title: 'Video editing', note: 'Cutting stories together.' },
    { title: 'Gaming', note: 'Strategy and a little chaos.' },
    { title: 'Films', note: 'Always one more to watch.' },
    { title: 'Reading', note: 'Fiction and big ideas.' },
  ],
}
