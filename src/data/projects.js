

export const projects = [
  
    {
    slug: 'oag-pwa',
    id: 'oag-pwa',
    type: 'case-study',
    title: 'Ottawa Art Gallery: Accessible Wayfinding App',
    summary:
      'Accessible, mobile-first wayfinding web app built for the Ottawa Art Gallery, with an interactive map, landmark-based navigation and NaviLens integration.',
    image: '/images/oag-card.jpg',
    imageAlt:
      'The Explore OAG wayfinding app on a phone, showing a floor map of the Ottawa Art Gallery, next to the gallery building at dusk.',
    overview:
      "The Ottawa Art Gallery's layout is hard to read for visitors. Our team built an accessible web app that guides people through the building with an interactive map and landmark-based directions, reached by scanning QR codes.",
    problem:
      "The gallery's layout is complex, and visitors mostly rely on visual landmarks to find their way.",
    built:
      'A mobile-first web app with an interactive map, landmark-based directions, QR code entry points and NaviLens support, built around WCAG accessibility guidelines.',
    result:
      "Delivered ahead of schedule, with an automated survey and PDF reporting system. The gallery's director responded positively, and the gallery will decide if and when to run it.",
    video: '/videos/oag-demo.mp4',
    videoDescription:
      'Screen recording of a walkthrough of the app: the phone screen shows each tap as the visitor finds their way through the gallery.',
    highlights: [
      'Interactive map with landmark-based navigation, reached by scanning QR codes in the gallery.',
      'Automated demographic survey and PDF reporting, designed to replace a third-party subscription of about $3,500/year.',
      'Presented several QR code strategies to stakeholders and adapted the scope twice based on feedback.',
      'Delivered ahead of schedule with a 9-person Agile team. The gallery decides if and when to run it, and the director responded positively.',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'NaviLens', 'Figma'],
    links: [],
  },
  {
    slug: 'lgt-support',
    id: 'lgt-support',
    type: 'case-study',
    title: "Let's Get Together: Tech Support Booking",
    summary:
      'Frontend for the tech support booking platform of a nonprofit that helps seniors, students and job seekers.',
    overview:
      "Let's Get Together is a nonprofit that helps seniors, students and job seekers with technology. Our team of three built the frontend of its tech support booking platform: an accessible, responsive interface where people book help using a calendar and a validated form.",
    problem:
      'Seniors, students and job seekers face barriers to getting tech support and tech education.',
    built:
      'An accessible, responsive React frontend with calendar scheduling and form validation, plus integration documentation for the Google Calendar API.',
    result:
      "Features delivered on schedule, and the support section is live on the organization's website.",
    highlights: [
      'Accessible interface with calendar scheduling and form validation.',
      'Responsive components that work across devices.',
      'Built the frontend, coordinated the team and wrote the Google Calendar API integration docs.',
    ],
    stack: ['React', 'Figma'],
    links: [
      {
        label: 'Live site',
        url: 'https://tech4all.letsgettogether.ca/support',
      },
    ],
  },
  {
    slug: 'crapr',
    id: 'crapr',
    type: 'code',
    title: 'Crapr: Local Marketplace',
    summary:
      'Full-stack marketplace where people list and find unwanted items in their area.',
        highlights: [
      'Solved the problem of safely connecting buyers and sellers by designing and building a full REST-API-integrated user experience, from account creation and authentication to item search and listing management.',
      'Addressed data security needs by integrating JWT and Google OAuth for secure sign-in, protecting user data and private pages.',
      'Resolved multi-step transaction complexity with a structured workflow from initial interest to completed exchange, supported by location-based search and filtering.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Google OAuth'],
    links: [],
  },
  {
    id: 'crud-api',
    type: 'code',
    title: 'CRUD API with External Data',
    summary:
      'Backend service that exposes a clean API and enriches records from third-party sources.',
    highlights: [
      'Caching layer that speeds up responses and cuts external requests.',
      'Input validation and security checks against malformed data.',
    ],
    stack: ['Node.js', 'Express.js', 'Redis'],
    links: [],
  },
  {
    id: 'giftr',
    type: 'code',
    title: 'Giftr: Gift Tracking App',
    summary:
      'Cross-platform mobile app for tracking gift ideas for the people in your life.',
    highlights: [
      'Camera integration to attach photos to gift ideas.',
      'Birthday-sorted contacts list and validated forms.',
    ],
    stack: ['React Native', 'Expo', 'Context API'],
    links: [],
  },

    {
    id: 'dev-licious',
    type: 'website',
    title: 'Dev-licious: Recipe Website',
    summary:
      'Multi-page recipe website with filters, pagination, a recipe detail page, a blog and a newsletter signup.',
    highlights: [
      'Loads recipes from the DummyJSON API, with meal-type filters, sorting and pagination.',
      'Built as a multi-page site with shared header and footer across pages.',
      'Newsletter signup form handled by Formspree.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'Live site',
        url: 'https://chab0114.github.io/portfolio-recipe-website/',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/chab0114/portfolio-recipe-website',
      },
    ],
  },

]