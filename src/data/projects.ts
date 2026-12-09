// PROJECTS — every project on the site. Edit text here only.
//
// TEMPLATE (copy a block to add a project; delete a block to remove one; reorder to reorder):
//   slug:     url name -> #/work/<slug>
//   title, type ('company' | 'personal' | 'internship'), platform ('mobile' | 'web' | 'both')
//   summary:  one line      description: short overview paragraph
//   features: bullet list   stack: chips
//   problem / solution / impact: optional three-step story (skip for company projects)
//   architecture, challenges: optional paragraphs
//   videoUrl: YouTube link (leave '' to hide the video section)
//   images:   file names in /public/projects/<slug>/ (leave [] to hide the screenshot carousel)
//   before / after: optional two image names to enable the before/after slider
//   links:    { github?, playStore?, live? }
//   deployed: optional, where the app is live (e.g. 'Google Play Store')
//   credits: optional list of { text, label, url } to credit work that is not yours (designs, videos...)
//
// NOTE: texts below are drafts based on your plan — replace with README content.

export type Project = {
  slug: string
  title: string
  type: 'company' | 'personal' | 'internship'
  platform: 'mobile' | 'web' | 'both'
  summary: string
  description: string
  features: string[]
  stack: string[]
  problem?: string // problem/solution/impact are optional: leave them out to hide that block
  solution?: string
  impact?: string
  architecture?: string
  challenges?: string
  videoUrl: string
  images: string[]
  before?: string
  after?: string
  links: { github?: string; playStore?: string; live?: string }
  deployed?: string // where it is live, e.g. "Google Play Store". Shown as a "Live" tag on cards and counted in the at-a-glance numbers
  credits?: { text: string; label: string; url: string }[] // shown in a Credits box on the page
}


export const projects: Project[] = [
  {
    slug: 'vscope',
    deployed: 'Google Play Store: initial release and new versions',
    title: 'VScope',
    type: 'company',
    platform: 'mobile',
    summary: "Valuation Management System (VMS) mobile app, released on the Google Play Store and maintained through new versions.",
    description: "VScope is a Valuation Management System (VMS) mobile application built with Flutter and Dart at Pomodore Software Solutions LLP. I built and maintain it: I shipped the initial release to the Google Play Store and have kept it updated by releasing new versions.",
    features: [
      "Feature-first architecture with BLoC state management",
      "Responsive screens and reusable Flutter components",
      "REST APIs and JSON-based data for authentication, work item management, search and document management",
      "Document workflows for uploading, downloading and viewing files",
      "Real-time chat with SignalR: direct, group and context-based conversations",
      "Notification polling every 30 seconds replaced with SignalR events",
      "Chat and notification API calls optimized by passing user and conversation IDs directly",
      "Third-party packages used for functionality and user experience",
      "End-to-end manual testing of screens and workflows",
      "Initial release and ongoing version updates on the Google Play Store",
    ],
    stack: ['Flutter', 'Dart', 'BLoC', 'REST', 'JSON', 'SignalR', 'Git', 'Azure DevOps', 'Agile'],
    architecture: "Feature-first Flutter structure with BLoC for state management, a REST and JSON data layer, and SignalR for real-time chat and notifications.",
    challenges: "Moving notifications from polling to SignalR events, and avoiding unnecessary data-fetching by passing the required user and conversation IDs directly to chat and notification APIs.",
    videoUrl: '',
    images: [],
    links: { playStore: 'https://play.google.com/store/apps/details?id=in.pomodore.vscopehq' },
  },
  {
    slug: 'pomodore',
    deployed: 'Google Play Store: maintained versions of the mobile app',
    title: 'Pomodore App',
    type: 'company',
    platform: 'both',
    summary: "SaaS practice management app (React web and Flutter mobile) that I maintain, fixing bugs and releasing new versions on the Play Store.",
    description: "Pomodore is a SaaS-based practice management application built with React and TypeScript, with a Flutter mobile app on the Google Play Store. I started as an intern and contributed to the web app, and now I maintain both: building chat and real-time features with SignalR in the mobile app, fixing bugs, taking on small tasks in React and in the mobile app, and releasing the maintained versions.",
    features: [
      "Company settings features, including logo uploads, address management and invoice customization",
      "Invoice generation enhanced with company branding and tax details",
      "Bug fixing and small tasks in the React web app",
      "Maintenance of the Pomodore mobile app (Flutter)",
      "Built chat and real-time features with SignalR in the Pomodore mobile app",
      "Maintained versions of the mobile app released on the Google Play Store",
    ],
    stack: ['React', 'TypeScript', 'Flutter', 'Dart', 'SignalR'],
    videoUrl: '',
    images: [],
    links: { playStore: 'https://play.google.com/store/apps/details?id=in.pomodore.pomodore_mob' },
  },
  {
    slug: 'lumie',
    title: 'Lumie',
    type: 'personal',
    platform: 'mobile',
    summary: 'For the ones who light up your world: a dating app built on personality-based matching.',
    description: 'Lumie is a modern dating app that helps people form meaningful connections through personality-based matching. It guides users through an easy onboarding flow, from creating a profile and setting preferences to taking a personality quiz, to ensure better compatibility and authentic matches.',
    features: [
      'Personality-based matching through a personality quiz',
      'Multi-step onboarding: user details, relationship preferences and interests',
      'Profile setup with photos and videos',
      'Discover screen filtered by compatibility and preferences',
      'One-to-one chat once a match is made',
      'Firebase phone authentication with OTP verification',
      'Cloudinary integration for image and video handling',
      'Razorpay payment gateway',
      'AdMob (Google Ads) integration',
    ],
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'Cloudinary', 'Razorpay', 'AdMob'],
    problem: 'Dating apps often match on looks alone, so connections feel shallow and compatibility is left to chance.',
    solution: 'A guided onboarding and personality quiz that feeds a compatibility-filtered Discover screen, so people meet others who match their vibe.',
    impact: 'A complete product covering secure OTP login, media uploads, real-time chat, subscriptions through Razorpay and ads through AdMob.',
    architecture: 'Flutter and Dart frontend. Firebase Authentication handles OTP phone login, Firestore stores user data and matches in real time, and Cloudinary hosts photos and videos.',
    videoUrl: 'https://youtu.be/3BXyzFlH4Ac',
    images: ['1.webp', '2.webp', '3.webp', '4.webp', '5.webp', '6.webp'],
    links: { github: 'https://github.com/muhammed-suhaid/Lumie' },
  },
  {
    slug: 'rentyne',
    title: 'Rentyne',
    type: 'personal',
    platform: 'mobile',
    summary: 'Your ride, your way: a car rental app for modified and premium cars.',
    description: 'Rentyne is a car rental app built with Flutter and Dart, designed for people who love modified and premium cars. Users can browse, explore and rent cars by their favorite brands, check car details, view images and video previews, and pick start and end dates to rent. The app uses dummy data and has no booking logic. Car images and videos are stored in Google Drive and loaded through shareable links, which keeps the app small and light.',
    features: [
      'Browse a collection of premium and modified cars from different brands',
      'Brand categories to find cars by preferred brand',
      'Car details with descriptions, images and video previews',
      'Booking screen to select start and end dates',
      'Images and videos loaded from Google Drive shareable links to reduce app size and load',
    ],
    stack: ['Flutter', 'Dart', 'Third-party packages', 'Google Drive (media)'],
    architecture: 'Flutter and Dart UI with dummy data. Car images and videos are hosted on Google Drive and fetched through shareable links instead of being bundled, so the app stays small and light.',
    credits: [{ text: 'Car videos are from The Lowdown on YouTube:', label: 'The Lowdown', url: 'https://youtube.com/@the-lowdown' }],
    videoUrl: 'https://youtu.be/iBAsAODaTv0',
    images: ['1.webp', '2.webp', '3.webp', '4.webp', '5.webp', '6.webp'],
    links: { github: 'https://github.com/muhammed-suhaid/rentyne' },
  },
  // {
  //   slug: 'nyayadesk',
  //   title: 'NyayaDesk',
  //   type: 'personal',
  //   platform: 'web',
  //   summary: 'Legal help desk web app with a Flask backend.',
  //   description: 'A React frontend with a Flask and SQLAlchemy backend. (Gemini AI feature to be confirmed before launch.)',
  //   features: ['React frontend', 'Flask API', 'SQLAlchemy models'],
  //   stack: ['React', 'Flask', 'SQLAlchemy'],
  //   problem: 'Legal information is hard to navigate.',
  //   solution: 'A simple desk-style interface to organise and find it.',
  //   impact: 'Full-stack practice from UI to database.',
  //   videoUrl: '',
  //   images: [],
  //   links: { github: 'https://github.com/muhammed-suhaid/nyayadesk' },
  // },
  // {
  //   slug: 'bagguard',
  //   title: 'BagGuard',
  //   type: 'personal',
  //   platform: 'mobile',
  //   summary: 'Keep track of your belongings. (Details pending README.)',
  //   description: 'Placeholder — paste the README so I can fill this in accurately.',
  //   features: ['TODO'],
  //   stack: ['Flutter'],
  //   problem: 'TODO',
  //   solution: 'TODO',
  //   impact: 'TODO',
  //   videoUrl: '',
  //   images: [],
  //   links: { github: 'https://github.com/muhammed-suhaid/bagguard' },
  // },
  {
    slug: 'skysync',
    title: 'SkySync',
    type: 'personal',
    platform: 'mobile',
    summary: 'Your personal weather guide: real-time weather for your location.',
    description: 'SkySync is a weather app that automatically detects your location and provides real-time weather updates. Using the OpenWeatherMap API, it fetches weather data based on your longitude and latitude for accurate, up-to-date forecasts. The UI follows a Figma design created by another designer (credited below); I built the app itself in Flutter.',
    features: [
      'Real-time weather updates from the OpenWeatherMap API',
      'Automatic location detection, or manual selection',
      'Temperature, humidity, wind speed and other key metrics',
      'Home screen with real-time weather details, conditions and forecasts',
      'Loading screen with an animated icon while fresh data is fetched',
    ],
    stack: ['Flutter', 'Geolocator', 'HTTP', 'OpenWeatherMap API', 'Lottie'],
    architecture: 'Geolocator supplies the latitude and longitude, the HTTP package requests the OpenWeatherMap API, and Lottie animations show the weather and loading states.',
    credits: [{ text: 'The UI design was created by another designer. I built the app from this Figma design:', label: 'Weather App Template (Figma Community)', url: 'https://www.figma.com/community/file/1177627357046864157/weather-app-template' }],
    videoUrl: 'https://youtube.com/shorts/5G0MpBdvDBY',
    images: ['1.webp', '2.webp', '3.webp', '4.webp'],
    links: { github: 'https://github.com/muhammed-suhaid/skysync' },
  },
  {
    slug: 'petadopt',
    title: 'Petadopt',
    type: 'personal',
    platform: 'mobile',
    summary: 'Discover your perfect pet: a pet adoption app UI built with Flutter.',
    description: 'Petadopt is a dedicated app for pet lovers, designed to make finding and adopting pets easier. It offers a user-friendly interface where users can browse a variety of pets and view detailed profiles. This is a UI-focused project: it covers the screens and design, without backend functionality.',
    features: [
      'Pet listings with photos, descriptions, age, breed and adoption fee',
      'Home screen showcasing featured pets and pet categories',
      'Pet details screen with comprehensive information and images',
      'Cart screen to manage selected pets before adoption',
      'Responsive, visually engaging Flutter UI',
    ],
    stack: ['Flutter'],
    videoUrl: 'https://youtube.com/shorts/7ZgAIKz5avc',
    images: ['1.webp', '2.webp', '3.webp', '4.webp'],
    links: { github: 'https://github.com/muhammed-suhaid/petadopt' },
  },
  {
    slug: 'plantique',
    title: 'Plantique',
    type: 'personal',
    platform: 'mobile',
    summary: 'Plant shopping experience: a Flutter app with Riverpod and Firebase authentication.',
    description: 'Plantique is a plant shopping app crafted with Flutter and integrated with Firebase and Riverpod. Designed for plant enthusiasts and collectors, it provides a seamless experience for exploring, managing and purchasing a variety of plants. It is a UI-focused project: Firebase handles email authentication, and the rest of the app is the interface and flow.',
    features: [
      'Email authentication: create an account, log in and log out securely with Firebase',
      'Browse a diverse collection of plants with descriptions and images',
      'Plant details with care instructions and additional photos',
      'Add to cart, review selections, remove plants or clear the cart',
      'Get Started, Login, Registration, Home, Plant Details, Cart and Settings screens',
      'Home screen with featured plants, new arrivals and seasonal recommendations',
    ],
    stack: ['Flutter', 'Riverpod', 'Firebase Authentication'],
    architecture: 'Flutter UI for iOS and Android, Riverpod for state management, and Firebase Authentication for secure user sign-up and login.',
    videoUrl: 'https://youtu.be/JyWtZMq6m2g',
    images: ['1.webp', '2.webp', '3.webp', '4.webp'],
    links: { github: 'https://github.com/muhammed-suhaid/plantique' },
  },
  {
    slug: 'safai-globe',
    title: 'Safai Globe',
    type: 'company',
    platform: 'mobile',
    summary: "Cleaning service application built during my Flutter internship at ENKE Consulting.",
    description: "Safai Globe is a cleaning service application that I developed during my Flutter internship at ENKE Consulting Services using Flutter, REST APIs and an MVC architecture.",
    features: [
      "Booking of cleaning services",
      "Profile management",
      "Service scheduling",
      "Feedback",
      "Order management",
      "Third-party packages for UI components",
    ],
    stack: ['Flutter', 'REST', 'MVC'],
    architecture: "MVC architecture with Flutter on the front end and REST APIs for data.",
    videoUrl: '',
    images: [],
    links: {},
  },
]
