export const site = {
  name: 'Abu Thahir',
  role: 'UI/UX Designer & Frontend Developer',
  tagline:
    'I design meaningful digital experiences and develop modern, responsive websites that combine beautiful interfaces with seamless functionality.',
  email: 'abu10thahir7@gmail.com',
  phone: '+91 8921966269',
  location: 'Kerala, India',
  url: 'https://abuthahir.dev',

  social: {
    github: 'https://github.com/Abu10thahir7-github',
    linkedin: 'https://www.linkedin.com/in/abuthahir-es/',
    twitter: 'https://twitter.com/',
    instagram: 'https://www.instagram.com/abuthahir.dev/',
    whatsapp: 'https://wa.me/918921966269',
    facebook: 'https://www.facebook.com/',
    pinterest: 'https://in.pinterest.com/abu10thahir7',
    youtube: 'https://www.youtube.com/@abuflow-t1b',
  },
};
export const stats = [
  { label: 'Experience', value: '2+ Years' },
  { label: 'Projects', value: '15+' },
  { label: 'Tech Stack', value: '10+' },
  { label: 'Focus', value: 'UI/UX & Dev ' },
];

export const heroStack = [
  'UI/UX Design',
  'Figma',
  'UX Research',
  'Wireframing',
  'Prototyping',
  'React',
  'Next.js',
  'Tailwind CSS',
];

export const services = [
  {
    title: 'UI/UX Design',
    description: 'Designing intuitive and user-friendly digital experiences.',
    icon: 'PenTool',
  },
  {
    title: 'UX Research',
    description: 'Understanding users and identifying their needs.',
    icon: 'Users',
  },
  {
    title: 'Wireframing & Prototyping',
    description: 'Creating wireframes and interactive prototypes.',
    icon: 'Layers',
  },
  {
    title: 'Frontend Development',
    description: 'Building modern interfaces with React and Next.js.',
    icon: 'Code2',
  },
  {
    title: 'Responsive Web Design',
    description: 'Creating seamless experiences across all devices.',
    icon: 'Smartphone',
  },
  {
    title: 'Design to Code',
    description: 'Turning Figma designs into pixel-perfect websites.',
    icon: 'PanelsTopLeft',
  },
];

export const about = {
  paragraphs: [
    "I'm Abu Thahir, a UI/UX Designer & Frontend Developer passionate about creating intuitive digital experiences and modern web interfaces. I combine user-centered design principles with frontend technologies to build websites that are visually engaging, accessible, and easy to use.",

    "My journey started with frontend development, where I discovered my interest in UI/UX design and the importance of understanding user needs. Through self-learning, practical projects, and hands-on experience, I've developed skills in interface design, wireframing, prototyping, and responsive web development ",

    "I enjoy exploring design ideas, solving user experience challenges, and transforming concepts into polished digital products. I'm continuously improving my design and development skills to create meaningful experiences that bring value to users and businesses.",
  ],
};

export const education = [
  {
    period: '2025 - Present',
    title: 'Sreenarayanaguru Open University',
    subtitle: 'BCA — Bachelor of Computer Applications',
  },
  {
    period: '2021 - 2023',
    title: 'Keralassery Higher Secondary School',
    subtitle: 'Higher Secondary Education',
  },
  {
    period: '2019 - 2021',
    title: 'K.P.R.P Higher Secondary School',
    subtitle: 'Secondary Education',
  },
];

export const experience = [
  {
    period: 'Oct 2023 - Oct 2024',
    title: 'MERN Stack Developer Intern',
    subtitle: 'Softroniics',
    description:
      'Worked on full-stack web development with a strong focus on frontend development, responsive UI implementation and user experience. Contributed to real-world application development and collaborated with team members to build practical web solutions.',
  },
  {
    period: 'Jul 2025 - Dec 2025',
    title: 'Frontend Developer',
    subtitle: 'Giftsy — Personalized Gifts / E-commerce',
    description:
      'Worked on frontend interfaces for an e-commerce experience, focusing on responsive layouts, reusable components, interactive UI elements and consistent visual design across different devices.',
  },
  {
    period: 'Oct 2024 - Present',
    title: 'Freelance Full Stack Developer',
    subtitle: 'Self-employed',
    description:
      'Designing and developing responsive websites and web applications for different use cases. Working across frontend and backend development, including UI implementation, REST APIs, databases and deployment.',
  },
];

export const skills = {
  uiux: [
    { name: 'Figma' },
    { name: 'UI Design' },
    { name: 'UX Research' },
    { name: 'Wireframing' },
    { name: 'Prototyping' },
    { name: 'Auto Layout' },
    { name: 'Design Systems' },
    { name: 'User Testing' },
    { name: 'Visual Design' },
    { name: 'Usability' },
    { name: 'Accessibility' },
    { name: 'User-Centered Design' },
  ],

  frontend: [
    { name: 'HTML5' },
    { name: 'CSS3' },
    { name: 'JavaScript' },
    { name: 'TypeScript' },
    { name: 'React.js' },
    { name: 'Next.js' },
    { name: 'Tailwind CSS' },
    { name: 'Redux Toolkit' },
    { name: 'GSAP' },
    { name: 'Sass / SCSS' },
    { name: 'Material UI' },
    { name: 'Responsive Web Design' },
  ],

  backend: [
    { name: 'Node.js' },
    { name: 'NestJS' },
    { name: 'Express.js' },
    { name: 'Prisma ORM' },
    { name: 'REST APIs' },
    { name: 'API Integration' },
    { name: 'Server-side Development' },
  ],

  databases: [{ name: 'PostgreSQL' }, { name: 'MongoDB' }, { name: 'SQL' }],

  tools: [
    { name: 'Figma' },
    { name: 'Git' },
    { name: 'GitHub' },
    { name: 'VS Code' },
    { name: 'Cursor' },
    { name: 'Postman' },
    { name: 'Vercel' },
    { name: 'Jira' },
    { name: 'Canva' },
  ],

  engineering: [
    { name: 'Component Design' },
    { name: 'Reusable Components' },
    { name: 'State Management' },
    { name: 'API Integration' },
    { name: 'Clean Architecture' },
    { name: 'Performance Optimization' },
    { name: 'React Query' },
  ],
};

export type Category = 'UI/UX' | 'Web' | 'Graphic Design' | 'Freelance' | 'Learning';
export type FontSample = {
  name: string; // any Google Font name, exactly as spelled on fonts.google.com
  usage: string;
  weight?: number; // optional, only if the font has that weight
};
export type CaseBlock = {
  title: string;
  text?: string;
  list?: string[];
  images?: string[];
  colors?: { name: string; hex: string }[];
  fonts?: FontSample[]; // new
};

export type GraphicType =
  | 'Poster Design'
  | 'Social Media Design'
  | 'Promotional Graphics'
  | 'Advertising Creatives'
  | 'Typography & Creative Graphics'
  | 'Branding & Visual Identity';

export type Artwork = {
  src: string;
  alt: string;
  width: number;    // real pixel size of the file, keeps the aspect ratio exact
  height: number;
  caption?: string;
};
export type CaseSectionKey =
  | 'overview'
  | 'research'
  | 'ux'
  | 'ui'
  | 'prototype'
  | 'development'
  | 'deployment'
  | 'conclusion'| 'gIntro' | 'gObjectives' | 'gDirection' | 'gInspiration' | 'gProcess'
  | 'gStyle' | 'gComposition' | 'gDesigns' | 'gOutcome';

export type StackGroup = { group: string; items: string[] };
export type CaseStudy = {
  role?: string;
  duration?: string;
  tools?: string[];
  stack?: StackGroup[];
  sections: Partial<Record<CaseSectionKey, CaseBlock[]>>;
};
export type Project = {
  slug: string;
  name: string;
  description: string;
  image: string;
  categories: Category[]; // was: category
  color: string;
  year: string;
  technologies?: string[];
  featured?: boolean;
  link?: string; // live website
  figma?: string; // Figma prototype
  behance?: string;
  caseStudy?: CaseStudy; // Behance presentation
  gallery?: string[];
  repo?: string; // GitHub link, useful for learning projects
   graphicType?: GraphicType;
  artworks?: Artwork[];
};
export const projects: Project[] = [
  {
    slug: 'sadikvh-portfolio',
    name: 'Sadik VH Portfolio',
    image: '/images/sadik-portfolio/sadik-portfolio-thum.png',
    gallery: [
      '/images/sadik-portfolio/sadik-portfolio-thum.png',
      '/images/sadik-portfolio/sadikvh-home-page.png',
      '/images/sadik-portfolio/responsive.png',
    ],
    description:
      'A cinematic personal portfolio website for Muhammed Sadik VH, showcasing his work as a Video Editor and Videographer. The website highlights video editing projects, creative services, software skills, and contact information through a modern dark interface with immersive animations and video previews.',
    categories: ['Freelance', 'Web', 'UI/UX'],
    color: '#af1819',
    year: '2026',
    technologies: [
      'Astro',
      'TypeScript',
      'Tailwind CSS 4',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Lenis',
      'Astro Sitemap',
    ],
    featured: true,
    link: 'https://sadikvh.vercel.app',
    repo: 'https://github.com/Abu10thahir7-github/sadikvh-porfolio',
    figma: '',
    behance:
      'https://www.behance.net/gallery/259423215/Creative-Video-Editor-Videographer-Portfolio-Website/modules/1519438085',

    caseStudy: {
      role: 'Frontend Developer',
      duration: '1 Week',
      tools: ['VS Code', 'Figma - not documented', 'Git', 'GitHub', 'Astro', 'TypeScript'],

      stack: [
        {
          group: 'Frontend',
          items: ['Astro', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS 4'],
        },
        {
          group: 'Animation & Interaction',
          items: [
            'CSS Animations',
            'Lenis Smooth Scrolling',
            'Scroll-based Effects',
            'Responsive Navigation',
          ],
        },
        {
          group: 'SEO & Optimization',
          items: [
            'Astro Sitemap',
            'Open Graph Metadata',
            'Twitter Cards',
            'Schema.org Structured Data',
            'Responsive Images',
          ],
        },
        {
          group: 'Development Tools',
          items: ['Git', 'GitHub', 'VS Code', 'npm'],
        },
      ],

      sections: {
        overview: [
          {
            title: 'Project Overview',
            text: 'Sadik VH Portfolio is a personal portfolio website created to present the creative work and professional services of Muhammed Sadik VH, a Video Editor and Videographer from Kerala, India. The website provides a cinematic experience where visitors can explore his profile, editing skills, services, video projects, and contact information.',
          },
          {
            title: 'Highlights',
            list: [
              'Personal portfolio for a video editor and videographer',
              'Cinematic dark-themed visual design',
              'Video-based project showcase',
              'Dedicated services and skills sections',
              'Direct email and WhatsApp contact options',
            ],
          },
        ],

        research: [
          {
            title: 'UX Research',
            text: 'A separate UX research process, user interviews, competitor analysis, and usability research documentation were not available in the repository.',
          },
          {
            title: 'Audience & Goals',
            list: [
              'Target audience: creators, brands, and potential clients',
              'Website purpose: showcase creative work and professional services',
              'Research documentation: Not specified',
            ],
          },
        ],

        ux: [
          {
            title: 'User Flow & Wireframes',
            images: [
              '/images/sadik-portfolio/user-flow.png',
              '/images/sadik-portfolio/sadik-wareframe.png',
            ],
          },

          {
            title: 'Flow & Features',
            list: [
              'Home: Discover the creator and professional role',
              'Profile: Learn about the creator and software skills',
              'Services: Explore available creative services',
              'Projects: Watch featured video previews',
              'Contact: Connect through email, WhatsApp, or social media',
              'Fixed floating navigation with an active navigation indicator',
              'Smooth anchor scrolling and responsive section layouts',
              'Direct contact links',
            ],
          },
        ],

        ui: [
          {
            title: 'High-fidelity Screens',
            images: [
              '/images/sadik-portfolio/sadikvh-home-page.png',
              '/images/sadik-portfolio/sadikvh-about.png',
              '/images/sadik-portfolio/sadikvh-services.png',
              '/images/sadik-portfolio/sadikvh-projects.png',
              '/images/sadik-portfolio/sadikvh-footer.png',
            ],
          },
          {
            title: 'Visual Direction',
            text: 'The interface follows a cinematic visual direction inspired by video editing environments. A dark background, bold condensed headings, crimson highlights, and subtle motion effects create a consistent visual identity.',
          },
          {
            title: 'Color Palette',
            colors: [
              { name: 'Ink Background', hex: '#02050A' },
              { name: 'Navy', hex: '#06314D' },
              { name: 'Steel', hex: '#C9CED6' },
              { name: 'Crimson Accent', hex: '#A50F22' },
              { name: 'Hero Accent', hex: '#AF1819' },
              { name: 'White', hex: '#FFFFFF' },
            ],
          },
          {
            title: 'Typography, Style & Components',
            list: [
              'Bebas Neue and Montserrat typography',
              'Cinematic dark theme with oversized typography',
              'Glassmorphism navigation, rounded service cards, and video preview layouts',
              'Subtle gradients and lighting effects',
              'Hero, profile and skills, animated skills marquee, service cards, bento-style video gallery, floating navigation, contact section, and responsive footer',
            ],
          },
          {
            title: 'Typography System',
            fonts: [
              { name: 'Bebas Neue', usage: 'Display headings · Section titles · Large typography' },
              { name: 'Montserrat', usage: 'Body text · Descriptions · Navigation · Buttons' },
            ],
          },
        ],

        prototype: [
          {
            title: 'Prototype & Interactions',
            text: 'A separate Figma prototype was not documented. The implemented website includes interactive navigation, animated hero typography, smooth scrolling, floating background elements, and looping video previews.',
          },
          {
            title: 'Interactions',
            list: [
              'Animated hero text reveal',
              'Smooth scrolling with Lenis',
              'Active navigation indicator',
              'Navigation hide and reveal on scroll',
              'Animated skills marquee',
              'Hover effects on service cards',
              'Looping video previews',
              'Reduced-motion support',
            ],
          },
        ],

        development: [
          {
            title: 'Frontend Development',
            text: 'Developed using Astro with TypeScript and Tailwind CSS 4. The website is structured into reusable Astro components, separating the layout, navigation, hero, profile, services, project gallery, and contact sections.',
          },
          {
            title: 'Implementation',
            list: [
              'Component-based Astro architecture',
              'Reusable layout and section components',
              'Responsive layouts using Tailwind CSS',
              'Custom CSS animations and Lenis smooth scrolling',
              'Video-based project gallery',
              'SEO metadata, structured data, and sitemap integration',
              'Reduced-motion accessibility support',
            ],
          },
          {
            title: 'Potential Improvements',
            list: [
              'Add project-specific video descriptions and case studies',
              'Improve keyboard accessibility across all interactions',
              'Add optimized video posters and loading fallbacks',
              'Add documented performance and usability testing',
            ],
          },
        ],

        deployment: [
          {
            title: 'Deployment & Optimization',
            text: 'The project configuration identifies https://sadikvh.vercel.app as the canonical website URL. The Astro configuration includes sitemap integration and the layout includes SEO and social-sharing metadata.',
          },
          {
            title: 'Optimizations',
            list: [
              'SEO metadata',
              'Open Graph and Twitter metadata',
              'Structured data',
              'Responsive image handling',
              'Lazy-loaded profile images',
              'Video preload set to none',
              'Reduced-motion support',
            ],
          },
        ],

        conclusion: [
          {
            title: 'Project Outcome',
            text: 'The project delivers a cinematic portfolio experience focused on presenting video editing and videography work. It combines a distinctive visual identity, animated interactions, video previews, service information, and direct contact options in a single-page website.',
          },
          {
            title: 'Key Learnings',
            list: [
              'Astro component architecture',
              'Responsive frontend development',
              'Advanced CSS animation techniques',
              'Smooth scrolling and interaction design',
              'Video gallery implementation',
              'SEO and metadata integration',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'talk-tower',
    name: 'Talk-Tower',
    image: '/images/talk-tower/talk-tower-cover.png',
    gallery: [
      '/images/talk-tower/talk-tower-cover.png',
      '/images/talk-tower/home-page.jpg',
      '/images/talk-tower/7.png',

    ],
    description:
      'Talk Tower is a language learning institute website designed to help students discover language courses and educational opportunities. It showcases training programs, course benefits, student reviews, and information about the institute, providing visitors with an easy way to explore courses and connect with the academy.   The website focuses on making language learning opportunities accessible through a clear, informative, and user-friendly digital experience.',
    categories: ['Freelance', 'Web'],
    color: '#bc0000',
    year: '2025',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Router', 'Font Awesome'],
    featured: true,
    link: 'https://talk-tower.vercel.app',
    repo: 'https://github.com/Abu10thahir7-github/Talk-Tower',
    behance: 'https://www.behance.net/gallery/259978989/Language-Learning-Website-UIUX-Frontend',

    caseStudy: {
      role: 'Frontend Developer',
      duration: '1 Week',
      tools: ['VS Code', 'React', 'Vite', 'Tailwind CSS', 'GitHub'],

      stack: [
        {
          group: 'Frontend',
          items: ['React 18', 'JavaScript', 'Vite 5', 'React Router DOM'],
        },
        {
          group: 'UI Development',
          items: [
            'Tailwind CSS',
            'Responsive Layouts',
            'Reusable Components',
            'Font Awesome',
            'Heroicons',
          ],
        },
        {
          group: 'Tools',
          items: ['VS Code', 'Git', 'GitHub', 'Vercel'],
        },
      ],
      sections: {
        overview: [
          {
            title: 'Project Overview',
            text: 'Project Overview Talk Tower is a language learning institute website developed to introduce the academy, showcase its educational programs and help students explore available courses. The website brings important information together through dedicated pages and organized content sections, creating a straightforward experience for visitors.',
          },
          {
            title: 'Project Highlights',
            list: [
              'Course Discovery: Dedicated course sections and an All Courses page for exploring learning programs.',
              'Institute Information: Dedicated About page introducing the academy.',
              'Benefits & Reviews: Sections presenting course benefits and student feedback.',
              'Gallery: A visual section showcasing the institute.',
              'Multi-page Navigation: Separate Home, All Courses, About and Contact routes.',
              'Contact Access: Dedicated contact page and contact section for visitors.',
              'Reusable Components: React-based components for organizing website sections.',
              'Responsive Interface: Tailwind CSS layouts designed to adapt to different screen sizes.',
            ],
          },
        ],

        research: [
          {
            title: 'Website Requirements',
            text: 'The website needed to communicate the available language courses clearly and provide visitors with easy access to institute information and contact options.',
          },
          {
            title: 'Information Architecture',
            list: [
              'Home page and course introduction',
              'Course listings',
              'Institute information',
              'Benefits and reviews',
              'Gallery',
              'Contact page',
            ],
          },
          {
            title: 'User Needs',
            list: [
              'Discover available language courses',
              'Understand course offerings',
              'Navigate between website pages',
              'Find institute contact information',
            ],
          },
        ],

        ux: [
          {
            title: 'User Flow & Wireframes',
            images: ['/images/talk-tower/userFlow.png', '/images/talk-tower/wireframes.png'],
          },
          {
            title: 'Website Structure',
            text: 'Organizing the website into dedicated sections and pages so visitors can explore courses, institute information and contact details.',
          },
          {
            title: 'Navigation Planning',
            text: 'Using React Router to organize the main website routes, including Home, All Courses, About and Contact.',
          },
          {
            title: 'Content Organization',
            text: 'Presenting course details, benefits and reviews in separate sections to make the website content easier to explore.',
          },
        ],

        ui: [
          {
            title: 'Visual Interface',
            text: 'A clean educational website interface using a red, yellow and neutral color palette to create visual distinction and highlight important content.',
          },
          {
            title: 'Typography & Layout',
            text: 'Using clear headings, structured content sections and card-based layouts to organize course information.',
          },
          {
            title: 'Website Screens',
            images: [
              '/images/talk-tower/home-page.jpg',
              '/images/talk-tower/2.jpg',
              '/images/talk-tower/3.jpg',
              '/images/talk-tower/4.jpg',
              '/images/talk-tower/5.jpg',
            ],
          },
          {
            title: 'Color Palette',
            colors: [
              { name: 'Primary Red', hex: '#BC0000' },
              { name: 'Yellow', hex: '#FFCC00' },
              { name: 'Light Yellow', hex: '#FFDB4D' },
              { name: 'Soft Cream', hex: '#FFF5CC' },
              { name: 'Deep Navy', hex: '#262543' },
              { name: 'Black', hex: '#000000' },
            ],
          },
          {
            title: 'Typography, Style & Components',
            list: [
              'Typography — Poppins, a clean sans-serif typeface used throughout the website.',
              'Font Weight — Light (300), with bold and semibold styles used for headings and important content.',
              'Heading Style — Large, bold headings with uppercase styling in selected sections.',
              'Primary Color — Red (#BC0000) for brand accents, headings and important buttons.',
              'Accent Colors — Yellow (#FFCC00) and light yellow for highlights and visual emphasis.',
              'Background Style — White and light gray surfaces, with deep navy (#262543) and dark sections for contrast.',
              'Text Style — Dark headings and gray supporting text for clear content hierarchy.',
              'Buttons — Rounded button designs with solid backgrounds, borders and hover transitions.',
              'Cards — Rounded cards with subtle shadows, borders and hover effects.',
              'UI Components — Navigation bar, course cards, benefit sections, review cards, gallery, contact form and footer.',
              'Visual Effects — Gradient headings, hover transitions, rounded corners and subtle shadows.',
              'Layout Style — Structured content sections, flexible layouts and responsive spacing using Tailwind CSS.',
            ],
          },
          {
            title: 'Typography System',
            fonts: [
              {
                name: 'Poppins',
                usage:
                  'Display headings · Section titles · Body text · Descriptions · Navigation · Buttons',
              },
            ],
          },
        ],

        prototype: [
          {
            title: 'Page Navigation',
            text: 'Implementing navigation between the home page, all courses, about and contact pages using React Router.',
          },
          {
            title: 'Interactive Elements',
            text: 'Adding buttons, course cards and navigation elements to support visitor interaction.',
          },
        ],

        development: [
          {
            title: 'Frontend Development',
            list: [
              'React component-based development',
              'JavaScript',
              'Vite development environment',
              'Tailwind CSS styling',
              'React Router navigation',
            ],
          },
          {
            title: 'Component Structure',
            text: 'Organizing the interface into reusable sections such as navigation, course listings, benefits, reviews and footer components.',
          },
          {
            title: 'Responsive Implementation',
            text: 'Using responsive Tailwind CSS utility classes to adapt page layouts across different screen sizes.',
          },
        ],

        deployment: [
          {
            title: 'Website Deployment',
            text: 'The project has a live website hosted on Vercel.',
          },
          {
            title: 'Project Links',
            list: [
              'Live website: https://talk-tower.vercel.app',
              'Source code: https://github.com/Abu10thahir7-github/Talk-Tower',
            ],
          },
        ],

        conclusion: [
          {
            title: 'Key Learnings',
            list: [
              'Building React-based website interfaces',
              'Organizing multi-page website layouts',
              'Implementing client-side routing',
              'Creating reusable UI components',
              'Working with responsive Tailwind CSS layouts',
            ],
          },
          {
            title: 'Future Improvements',
            list: [
              'Improve course discovery and filtering',
              'Add detailed course pages',
              'Improve accessibility',
              'Enhance contact and registration workflows',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'flyocean',
    name: 'Flyocean',
    image: '/images/tools-image/flyocean.webp',
    gallery: [
      '/images/flyocean/flyocean-cover.webp',
      '/images/flyocean/home-page.webp',
      '/images/flyocean/about-page.webp',
      '/images/flyocean/services-page.webp',
      '/images/flyocean/packages-page.webp',
      '/images/flyocean/contact-page.webp',
    ],
    description:
      'A modern travel and tourism website offering visa assistance, flight bookings, holiday packages and personalized travel services.',
    categories: ['UI/UX', 'Web', 'Freelance'],
    color: '#0ea5e9',
    year: '2025',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript'],
    featured: true,
    link: 'https://flyocean.vercel.app',
    repo: 'https://github.com/Abu10thahir7-github/Flyocean',

    caseStudy: {
      role: 'Frontend Developer & UI Designer',
      duration: 'Project duration to confirm',
      tools: ['VS Code', 'Next.js', 'Tailwind CSS', 'GitHub'],
      stack: [
        {
          group: 'Frontend',
          items: ['Next.js 15', 'React 19', 'JavaScript', 'Tailwind CSS 4'],
        },
        {
          group: 'UI Development',
          items: ['Responsive Design', 'Reusable Components', 'Lucide React', 'Headless UI'],
        },
        {
          group: 'Tools & Deployment',
          items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
        },
      ],

      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'Flyocean is a travel and tourism website designed to introduce travel services and help customers explore visa assistance, flight bookings, hotel reservations and holiday packages through one digital platform.',
          },
          {
            title: 'My Role',
            list: [
              'Frontend interface development',
              'UI implementation',
              'Responsive web design',
              'Reusable component development',
            ],
          },
          {
            title: 'Project Scope',
            text: 'A responsive travel agency website covering company information, travel services, holiday packages, FAQs and customer contact.',
          },
        ],

        research: [
          {
            title: 'Business Requirements',
            text: 'The website needed to present multiple travel services clearly and help customers find relevant information and contact the agency.',
          },
          {
            title: 'Information Architecture',
            list: [
              'Home and company introduction',
              'Visa and travel services',
              'Holiday packages',
              'Travel information and FAQs',
              'Contact and inquiry options',
            ],
          },
          {
            title: 'User Needs',
            list: [
              'Quick access to travel services',
              'Clear visa and package information',
              'Easy access to contact details',
              'Simple navigation across devices',
            ],
          },
        ],

        ux: [
          {
            title: 'Website Structure',
            text: 'Organizing travel services and company information into clear sections for easier navigation.',
          },
          {
            title: 'Responsive Layout Planning',
            text: 'Planning flexible layouts to maintain usability across desktop, tablet and mobile screens.',
          },
          {
            title: 'Component Planning',
            text: 'Structuring reusable interface components for consistent layouts and maintainable development.',
          },
        ],

        ui: [
          {
            title: 'Visual Design',
            text: 'A travel-focused visual direction designed to communicate trust, professionalism and a welcoming travel experience.',
          },
          {
            title: 'Typography & Layout',
            text: 'Consistent typography, content hierarchy and spacing to improve readability and navigation.',
          },
          {
            title: 'Website Screens',
            images: [
              '/images/flyocean/home-page.webp',
              '/images/flyocean/about-page.webp',
              '/images/flyocean/services-page.webp',
              '/images/flyocean/packages-page.webp',
            ],
          },
        ],

        prototype: [
          {
            title: 'Interactive Website',
            text: 'Implementing navigation, interactive interface elements and customer inquiry entry points.',
          },
          {
            title: 'Responsive Experience',
            text: 'Adapting the website layout for different screen sizes and devices.',
          },
        ],

        development: [
          {
            title: 'Technology Stack',
            list: ['Next.js 15', 'React 19', 'JavaScript', 'Tailwind CSS 4'],
          },
          {
            title: 'Component Development',
            text: 'Building reusable React components to maintain consistent UI patterns across website sections.',
          },
          {
            title: 'Responsive Development',
            text: 'Using responsive layouts and Tailwind CSS utilities to support different screen sizes.',
          },
        ],

        deployment: [
          {
            title: 'Testing',
            list: [
              'Responsive layout checks',
              'Navigation testing',
              'Cross-device interface review',
            ],
          },
          {
            title: 'Deployment',
            text: 'Deployed using Vercel with a custom domain and website configuration.',
          },
        ],

        conclusion: [
          {
            title: 'Challenges & Solutions',
            text: 'Organizing multiple travel services into a clear website structure while maintaining a consistent and responsive interface.',
          },
          {
            title: 'Key Learnings',
            list: [
              'Building reusable frontend components',
              'Creating responsive website layouts',
              'Organizing complex business information',
              'Developing service-focused web experiences',
            ],
          },
          {
            title: 'Future Improvements',
            list: [
              'Enhanced booking and inquiry experience',
              'Improved accessibility',
              'Advanced travel package filtering',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'trendzio-shop',
    name: 'Trendzio Shop',
    featured: true,
    image: '/images/tools-image/trendzio.webp',
    description:
      'E-commerce platform with product browsing, shopping cart functionality and a modern shopping experience.',
    categories: ['Freelance', 'UI/UX', 'Web'],
    color: '#22c55e',
    year: '2025',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    link: 'https://trendzio-nu.vercel.app',
  },
  {
    slug: 'score90x',
    name: 'Score90X',
    image: '/images/tools-image/scoreX90.webp',
    gallery: [
      '/images/tools-image/scoreX90.webp',
      '/images/soccer90x/soccer-home-page.png',
      '/images/soccer90x/2.png',
      '/images/soccer90x/3.png',
      '/images/soccer90x/4.png',
      '/images/soccer90x/5.png',
      '/images/soccer90x/6.png',
      '/images/soccer90x/7.png',
    ],
    description:
      'Football platform providing live match scores, fixtures, standings and football-focused information.',
    categories: ['UI/UX', 'Web', 'Learning'],
    color: '#0ea5e9',
    year: '2026',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Football API'],
    featured: true,
    link: 'https://world-cup-score90-x.vercel.app',
    repo: 'https://github.com/Abu10thahir7-github/WorldCup-Score90X',
    figma: 'https://www.figma.com/proto/...',
    behance: 'https://www.behance.net/gallery/...',
    caseStudy: {
      role: 'UI/UX Designer & Frontend Developer',
      duration: '4 weeks',
      tools: ['Figma', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      stack: [
        { group: 'Frontend', items: ['Next.js', 'TypeScript', 'Tailwind CSS'] },
        { group: 'Data & APIs', items: ['Football API', 'REST'] },
        { group: 'Design', items: ['Figma'] },
        { group: 'Tools & Deployment', items: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
      ],

      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'What the product is and what it should achieve.',
          },
          { title: 'My Role', list: ['UX research', 'UI design', 'Frontend development'] },
          { title: 'Scope', text: 'Web app, mobile-first, live scores and standings.' },
        ],
        research: [
          { title: 'Problem Statement', text: 'Fans have to check several apps for scores.' },
          {
            title: 'Competitor Analysis',
            list: ['What app A does well', 'Where app B falls short'],
          },
          {
            title: 'User Personas & Pain Points',
            list: ['Casual fan: wants quick scores', 'Hardcore fan: wants stats'],
          },
        ],
        ux: [
          { title: 'User Flow', images: ['/images/soccer90x/Score90X-User-Flow-Diagram.png'] },
          {
            title: 'Low-fidelity Wireframes',
            images: ['/images/soccer90x/Score90X-Wireframes.png'],
          },
        ],
        ui: [
          {
            title: 'Color Palette',
            colors: [
              { name: 'Accent', hex: '#22c55e' },
              { name: 'Background', hex: '#0b1220' },
            ],
          },
          { title: 'Typography', text: 'Fonts used and why.' },
          {
            title: 'High-fidelity Screens',
            images: ['/images/case/score90x-ui-1.webp', '/images/case/score90x-ui-2.webp'],
          },
        ],
        prototype: [
          {
            title: 'Interactive Prototype',
            text: 'Flows and transitions covered in the Figma prototype.',
          },
          { title: 'Usability Testing', text: 'Who tested it and what they said.' },
          { title: 'Design Improvements', list: ['Changed X because of Y'] },
        ],
        development: [
          { title: 'Technology Stack', list: ['Next.js', 'TypeScript', 'Football API'] },
          { title: 'Architecture & Components', text: 'How the project is structured.' },
          {
            title: 'Performance & Accessibility',
            list: ['Image optimization', 'Keyboard navigation'],
          },
        ],
        deployment: [
          { title: 'Testing', list: ['Cross-device testing', 'Browser compatibility'] },
          { title: 'Deployment', text: 'Deployed on Vercel.' },
        ],
        conclusion: [
          { title: 'Challenges & Solutions', text: 'Hardest problem and how you solved it.' },
          { title: 'Key Learnings', list: ['Lesson 1', 'Lesson 2'] },
          { title: 'Future Improvements', list: ['Push notifications', 'Dark/light themes'] },
        ],
      },
    },
  },
  {
    slug: 'velonto-food-delivery',
    name: 'Velonto Food Delivery',
    image: '/images/tools-image/velonto.webp',
    description:
      'Food delivery platform featuring restaurant discovery, food browsing and ordering experiences.',
    categories: ['UI/UX', 'Web', 'Learning'],
    color: '#f97316',
    year: '2024',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    featured: true,
    link: 'https://velonto.vercel.app',
    figma: 'https://www.figma.com/proto/...',
    behance: 'https://www.behance.net/gallery/...',
    repo: 'https://github.com/Abu10thahir7-github/Food-Delivery-App-site',
    caseStudy: {
      role: 'UI/UX Designer & Frontend Developer',
      duration: '4 weeks',
      tools: ['Figma', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'What the product is and what it should achieve.',
          },
          { title: 'My Role', list: ['UX research', 'UI design', 'Frontend development'] },
          { title: 'Scope', text: 'Web app, mobile-first, live scores and standings.' },
        ],
        research: [
          { title: 'Problem Statement', text: 'Fans have to check several apps for scores.' },
          {
            title: 'Competitor Analysis',
            list: ['What app A does well', 'Where app B falls short'],
          },
          {
            title: 'User Personas & Pain Points',
            list: ['Casual fan: wants quick scores', 'Hardcore fan: wants stats'],
          },
        ],
        ux: [
          { title: 'User Flow', images: ['/images/case/score90x-flow.webp'] },
          { title: 'Low-fidelity Wireframes', images: ['/images/case/score90x-wire.webp'] },
        ],
        ui: [
          {
            title: 'Color Palette',
            colors: [
              { name: 'Accent', hex: '#22c55e' },
              { name: 'Background', hex: '#0b1220' },
            ],
          },
          { title: 'Typography', text: 'Fonts used and why.' },
          {
            title: 'High-fidelity Screens',
            images: ['/images/case/score90x-ui-1.webp', '/images/case/score90x-ui-2.webp'],
          },
        ],
        prototype: [
          {
            title: 'Interactive Prototype',
            text: 'Flows and transitions covered in the Figma prototype.',
          },
          { title: 'Usability Testing', text: 'Who tested it and what they said.' },
          { title: 'Design Improvements', list: ['Changed X because of Y'] },
        ],
        development: [
          { title: 'Technology Stack', list: ['Next.js', 'TypeScript', 'Football API'] },
          { title: 'Architecture & Components', text: 'How the project is structured.' },
          {
            title: 'Performance & Accessibility',
            list: ['Image optimization', 'Keyboard navigation'],
          },
        ],
        deployment: [
          { title: 'Testing', list: ['Cross-device testing', 'Browser compatibility'] },
          { title: 'Deployment', text: 'Deployed on Vercel.' },
        ],
        conclusion: [
          { title: 'Challenges & Solutions', text: 'Hardest problem and how you solved it.' },
          { title: 'Key Learnings', list: ['Lesson 1', 'Lesson 2'] },
          { title: 'Future Improvements', list: ['Push notifications', 'Dark/light themes'] },
        ],
      },
    },
  },
  {
    slug: 'adidas-gsap-website',
    name: 'Adidas GSAP Website',
    image: '/images/tools-image/adidas.webp',
    description:
      'Animation-focused concept website featuring smooth interactions and modern motion design.',
    categories: ['UI/UX', 'Web', 'Learning'],
    color: '#111827',
    year: '2025',
    technologies: ['React', 'GSAP', 'JavaScript', 'CSS'],
    featured: true,
    link: 'https://gsap-addidas-web.vercel.app',
    repo: 'https://github.com/Abu10thahir7-github/gsap-Addidas-Boots-Shop-web',
    caseStudy: {
      role: 'UI/UX Designer & Frontend Developer',
      duration: '4 weeks',
      tools: ['Figma', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'What the product is and what it should achieve.',
          },
          { title: 'My Role', list: ['UX research', 'UI design', 'Frontend development'] },
          { title: 'Scope', text: 'Web app, mobile-first, live scores and standings.' },
        ],
        research: [
          { title: 'Problem Statement', text: 'Fans have to check several apps for scores.' },
          {
            title: 'Competitor Analysis',
            list: ['What app A does well', 'Where app B falls short'],
          },
          {
            title: 'User Personas & Pain Points',
            list: ['Casual fan: wants quick scores', 'Hardcore fan: wants stats'],
          },
        ],
        ux: [
          { title: 'User Flow', images: ['/images/case/score90x-flow.webp'] },
          { title: 'Low-fidelity Wireframes', images: ['/images/case/score90x-wire.webp'] },
        ],
        ui: [
          {
            title: 'Color Palette',
            colors: [
              { name: 'Accent', hex: '#22c55e' },
              { name: 'Background', hex: '#0b1220' },
            ],
          },
          { title: 'Typography', text: 'Fonts used and why.' },
          {
            title: 'High-fidelity Screens',
            images: ['/images/case/score90x-ui-1.webp', '/images/case/score90x-ui-2.webp'],
          },
        ],
        prototype: [
          {
            title: 'Interactive Prototype',
            text: 'Flows and transitions covered in the Figma prototype.',
          },
          { title: 'Usability Testing', text: 'Who tested it and what they said.' },
          { title: 'Design Improvements', list: ['Changed X because of Y'] },
        ],
        development: [
          { title: 'Technology Stack', list: ['Next.js', 'TypeScript', 'Football API'] },
          { title: 'Architecture & Components', text: 'How the project is structured.' },
          {
            title: 'Performance & Accessibility',
            list: ['Image optimization', 'Keyboard navigation'],
          },
        ],
        deployment: [
          { title: 'Testing', list: ['Cross-device testing', 'Browser compatibility'] },
          { title: 'Deployment', text: 'Deployed on Vercel.' },
        ],
        conclusion: [
          { title: 'Challenges & Solutions', text: 'Hardest problem and how you solved it.' },
          { title: 'Key Learnings', list: ['Lesson 1', 'Lesson 2'] },
          { title: 'Future Improvements', list: ['Push notifications', 'Dark/light themes'] },
        ],
      },
    },
  },

  {
    slug: 'bismi-events',
    name: 'Bismi Events',
    image: '/images/tools-image/bismi-events.webp',
    description:
      'Event management website concept for discovering, planning and booking event services.',
    categories: ['UI/UX', 'Web', 'Freelance'],
    color: '#ef4444',
    year: '2024',
    technologies: ['React', 'Tailwind CSS', 'Figma'],
    link: '',
  },

  {
    slug: 'react-weather-app',
    name: 'React Weather App',
    image: '/images/tools-image/React-Weather-App.png', // Add your project cover image
    gallery: [
      // Add your actual project screenshots here
    ],
    description:
      'A responsive weather application that allows users to search for locations and view current weather information, including temperature, weather conditions, humidity and wind speed.',
    categories: ['Web', 'Learning'],
    color: '#64748b',
    year: '2026', // Update to the actual project year
    technologies: ['React', 'JavaScript', 'Material UI', 'CSS', 'OpenWeatherMap API'],
    featured: false,
    link: 'https://react-weather-app-sepia-alpha.vercel.app/', // Add live deployment URL if available
    repo: 'https://github.com/Abu10thahir7-github/React-Weather-App',
    figma: '',
    behance: '',

    caseStudy: {
      role: 'Frontend Developer',
      duration: 'Not specified',
      tools: ['React', 'JavaScript', 'Material UI', 'CSS', 'Git', 'GitHub', 'VS Code'],
      stack: [
        {
          group: 'Frontend',
          items: ['React 18', 'JavaScript', 'CSS'],
        },
        {
          group: 'UI Components',
          items: ['Material UI', 'Material UI Icons'],
        },
        {
          group: 'Data & APIs',
          items: ['OpenWeatherMap API', 'Fetch API', 'REST'],
        },
        {
          group: 'Development & Tools',
          items: ['Create React App', 'Git', 'GitHub', 'VS Code'],
        },
      ],

      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'React Weather App is a weather information application that allows users to search for a city or location and retrieve its current weather conditions using the OpenWeatherMap API. The main objective is to provide essential weather information through a simple and easy-to-use interface.',
          },
          {
            title: 'My Role',
            list: [
              'Frontend development',
              'React component development',
              'API integration',
              'Responsive styling',
              'Weather data presentation',
            ],
          },
          {
            title: 'Scope',
            text: 'A responsive web application focused on location-based weather searches, current temperature, weather conditions and essential weather details.',
          },
        ],

        research: [
          {
            title: 'Problem Statement',
            text: 'Users need a simple way to check current weather conditions for different locations without navigating through complicated interfaces.',
          },
          {
            title: 'Project Goals',
            list: [
              'Make location-based weather searches simple.',
              'Present important weather information clearly.',
              'Provide useful weather details in one interface.',
              'Support different screen sizes.',
            ],
          },
          {
            title: 'User Needs',
            list: [
              'Quickly search for a city or location.',
              'View the current temperature.',
              'Understand current weather conditions.',
              'Check humidity, wind speed and feels-like temperature.',
            ],
          },
        ],

        ux: [
          {
            title: 'User Flow',
            text: 'The user enters a location, submits the search and receives weather information from the OpenWeatherMap API. Invalid locations and empty searches display error messages.',
          },
          {
            title: 'Search Interaction',
            list: [
              'Enter a location in the search field.',
              'Click the search button or press Enter.',
              'Retrieve weather information from the API.',
              'Display the weather details or an error message.',
            ],
          },
          {
            title: 'Low-fidelity Wireframes',
            text: 'Wireframes were not verified in the repository. Add your actual design images if available.',
            images: [],
          },
        ],

        ui: [
          {
            title: 'Visual Design',
            text: 'The interface uses a full-screen background image, a dark overlay, translucent weather information panels and a centered search interface.',
          },
          {
            title: 'Typography',
            text: 'The stylesheet specifies Muli as the body font family. The HTML document also loads Dosis from Google Fonts.',
          },
          {
            title: 'Interface Components',
            list: [
              'Location search input and search button.',
              'Location name and country information.',
              'Current temperature and weather condition.',
              'Weather condition icon.',
              'Feels-like temperature.',
              'Humidity information.',
              'Wind speed information.',
              'Error message display.',
            ],
          },
          {
            title: 'High-fidelity Screens',
            text: 'Add screenshots of the actual application here.',
            images: [],
          },
        ],

        prototype: [
          {
            title: 'Application Interactions',
            list: [
              'Location search interaction.',
              'Search using the Enter key.',
              'Dynamic weather information display.',
              'Weather icon updates based on API response.',
              'Error feedback for invalid searches.',
            ],
          },
          {
            title: 'Usability Testing',
            text: 'Formal usability testing results were not available in the inspected source files.',
          },
          {
            title: 'Potential Improvements',
            list: [
              'Improve search feedback and loading states.',
              'Provide clearer error messages.',
              'Improve keyboard and screen-reader accessibility.',
              'Display the searched location’s local time.',
            ],
          },
        ],

        development: [
          {
            title: 'Technology Stack',
            list: [
              'React 18',
              'JavaScript',
              'Material UI',
              'CSS',
              'OpenWeatherMap API',
              'Fetch API',
            ],
          },
          {
            title: 'Architecture & Components',
            text: 'The application uses a React functional component with useState for managing the search location, weather data, error messages and weather icon. The main interface is rendered conditionally based on the API response.',
          },
          {
            title: 'API Integration',
            text: 'The application requests current weather information from the OpenWeatherMap Current Weather API using a location query and metric units.',
          },
          {
            title: 'Responsive Development',
            list: [
              'Responsive layout using CSS media queries.',
              'Adjustments for tablet and mobile screen sizes.',
              'Flexible weather information layout.',
              'Mobile-specific weather icon sizing.',
            ],
          },
        ],

        deployment: [
          {
            title: 'Testing',
            list: [
              'Empty location validation.',
              'Invalid location error handling.',
              'Enter-key search interaction.',
              'Weather data rendering.',
            ],
          },
          {
            title: 'Deployment',
            text: 'Deployment platform and live application URL have not been verified.',
          },
        ],

        conclusion: [
          {
            title: 'Challenges & Solutions',
            list: [
              'API integration: Retrieved weather information using the OpenWeatherMap API.',
              'Dynamic data: Used React state to update the interface with API responses.',
              'Error handling: Added feedback for empty and invalid location searches.',
              'Responsive layout: Used CSS media queries to adapt the interface to smaller screens.',
            ],
          },
          {
            title: 'Key Learnings',
            list: [
              'Working with third-party weather APIs.',
              'Managing application state with React Hooks.',
              'Handling asynchronous API responses.',
              'Building responsive interfaces with CSS.',
              'Displaying dynamic data in React components.',
            ],
          },
          {
            title: 'Future Improvements',
            list: [
              'Add a weather forecast for upcoming days.',
              'Add geolocation-based weather detection.',
              'Add recent and favourite locations.',
              'Display local time for searched locations.',
              'Improve loading and error states.',
              'Improve accessibility and keyboard navigation.',
              'Secure API credentials using environment variables.',
            ],
          },
        ],
      },
    },
  },

  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    image: '/images/tools-image/qr-genaretor.png',
    gallery: [],
    description:
      'A simple QR Code Generator that allows users to convert text and URLs into QR code images using an external QR code API.',
    categories: ['Web', 'Learning'],
    color: '#494eea',
    year: '2026',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'QR Server API'],
    featured: false,
    link: 'https://main--qrcode-genretor.netlify.app/',
    repo: 'https://github.com/Abu10thahir7-github/QR-Code-Genaretor',
    figma: '',
    behance: '',

    caseStudy: {
      role: 'Frontend Developer',
      duration: 'Not specified',
      tools: ['HTML5', 'CSS3', 'JavaScript', 'VS Code', 'Git', 'GitHub'],
      stack: [
        {
          group: 'Frontend',
          items: ['HTML5', 'CSS3', 'JavaScript'],
        },
        {
          group: 'API Integration',
          items: ['QR Server API'],
        },
        {
          group: 'Tools & Development',
          items: ['VS Code', 'Git', 'GitHub'],
        },
      ],

      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'QR Code Generator is a simple web application that converts user-entered text and URLs into QR code images. The main objective is to provide a straightforward way to generate QR codes.',
          },
          {
            title: 'My Role',
            list: [
              'Frontend development',
              'HTML structure',
              'CSS styling and animations',
              'JavaScript functionality',
              'API integration',
            ],
          },
          {
            title: 'Scope',
            text: 'A lightweight web application focused on text and URL input, QR code generation, and displaying the generated QR code.',
          },
        ],

        research: [
          {
            title: 'Problem Statement',
            text: 'Users need a simple way to convert text or URLs into QR codes without a complicated process.',
          },
          {
            title: 'Research & Analysis',
            text: 'Formal UX research and competitor analysis were not documented in the available project files.',
          },
          {
            title: 'User Needs',
            list: [
              'Enter text or a URL easily',
              'Generate a QR code with one click',
              'View the generated QR code clearly',
              'Use a simple and understandable interface',
            ],
          },
        ],

        ux: [
          {
            title: 'User Flow',
            text: 'Enter text or URL → Click Generate QR Code → Send the input to the QR Server API → Display the generated QR code.',
          },
          {
            title: 'Low-fidelity Wireframes',
            text: 'Wireframes were not included in the repository.',
            images: [],
          },
        ],

        ui: [
          {
            title: 'Color Palette',
            colors: [
              { name: 'Primary', hex: '#494eea' },
              { name: 'Background', hex: '#221f1f' },
              { name: 'Container', hex: '#ffffff' },
            ],
          },
          {
            title: 'Typography',
            text: 'Poppins font family is declared in the CSS.',
          },
          {
            title: 'Interface Design',
            list: [
              'Centered white container',
              'Text and URL input field',
              'Primary QR generation button',
              'QR code image display area',
              'Animated input error feedback',
            ],
            images: [],
          },
        ],

        prototype: [
          {
            title: 'Interactive Prototype',
            text: 'A Figma prototype was not available in the repository. The implemented website provides a basic interactive QR generation flow.',
          },
          {
            title: 'Usability Testing',
            text: 'Usability testing details were not documented.',
          },
          {
            title: 'Design Improvements',
            list: [
              'Provide clearer input validation',
              'Improve feedback during QR code generation',
              'Add responsive layouts for mobile devices',
            ],
          },
        ],

        development: [
          {
            title: 'Technology Stack',
            list: [
              'HTML5 for page structure',
              'CSS3 for styling and animations',
              'JavaScript for user interactions',
              'QR Server API for QR code generation',
            ],
          },
          {
            title: 'Functionality & Implementation',
            list: [
              'Read text or URL from the input field',
              'Validate empty input',
              'Generate a QR code image through the external API',
              'Display the generated image dynamically',
              'Reveal the QR image using a CSS transition',
              'Show shake animation when the input is empty',
            ],
          },
          {
            title: 'Potential Improvements',
            list: [
              'Encode user input using encodeURIComponent',
              'Add API error handling',
              'Add QR code download functionality',
              'Improve responsive behavior',
              'Move JavaScript into a separate file',
            ],
          },
        ],

        deployment: [
          {
            title: 'Testing',
            text: 'Formal cross-device and browser compatibility testing details were not documented in the available files.',
          },
          {
            title: 'Deployment',
            text: 'A live deployment URL was not available in the inspected repository files.',
          },
        ],

        conclusion: [
          {
            title: 'Challenges & Solutions',
            text: 'The main implementation challenge addressed in the source code is dynamically displaying the generated QR code and providing visual feedback when the input is empty.',
          },
          {
            title: 'Key Learnings',
            list: [
              'Working with JavaScript DOM manipulation',
              'Integrating an external API',
              'Creating interactive UI elements with CSS',
              'Using CSS transitions and animations',
            ],
          },
          {
            title: 'Future Improvements',
            list: [
              'Download QR code as PNG',
              'Customize QR code size and colors',
              'Add loading and API error states',
              'Improve mobile responsiveness',
              'Enhance accessibility',
            ],
          },
        ],
      },
    },
  },

  {
    slug: 'note-app',
    name: 'Note App',
    image: '/images/tools-image/note-web-app.png',
    gallery: [],
    description:
      'A simple browser-based Note App that allows users to enter note titles and text, with basic localStorage integration and a clean interface.',
    categories: ['Web', 'Learning'],
    color: '#ff00ca',
    year: 'Not specified',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'Bootstrap Icons'],
    featured: false,
    link: 'https://abu10thahir7-github.github.io/Notes-App-JavaScript/intex.html',
    repo: 'https://github.com/Abu10thahir7-github/note---app',
    figma: '',
    behance: '',

    caseStudy: {
      role: 'Frontend Developer',
      duration: 'Not specified',
      tools: ['HTML5', 'CSS3', 'JavaScript', 'VS Code', 'Git', 'GitHub'],
      stack: [
        {
          group: 'Frontend',
          items: ['HTML5', 'CSS3', 'JavaScript'],
        },
        {
          group: 'Browser Storage',
          items: ['Local Storage'],
        },
        {
          group: 'Icons',
          items: ['Bootstrap Icons'],
        },
        {
          group: 'Tools & Development',
          items: ['VS Code', 'Git', 'GitHub'],
        },
      ],

      sections: {
        overview: [
          {
            title: 'Introduction & Objectives',
            text: 'Note App is a simple web application designed to provide an interface for entering note titles and note content. The project explores basic JavaScript interactions and browser localStorage.',
          },
          {
            title: 'My Role',
            list: [
              'Frontend development',
              'HTML structure',
              'CSS styling',
              'JavaScript DOM manipulation',
              'Browser storage integration',
            ],
          },
          {
            title: 'Scope',
            text: 'A lightweight note-taking interface with title input, note text area, an Add button, and a dropdown for displaying note titles.',
          },
        ],

        research: [
          {
            title: 'Problem Statement',
            text: 'Users need a simple interface to write and organize short notes without a complicated workflow.',
          },
          {
            title: 'Research & Analysis',
            text: 'Formal UX research and competitor analysis were not documented in the available repository files.',
          },
          {
            title: 'User Needs',
            list: [
              'Enter a note title',
              'Write note content',
              'Add a note through a simple action',
              'View entered note titles in a dropdown',
              'Access a straightforward interface',
            ],
          },
        ],

        ux: [
          {
            title: 'User Flow',
            text: 'Enter note title → Write note content → Click Add → Validate input → Store title and text in localStorage → Add the title to the dropdown.',
          },
          {
            title: 'Low-fidelity Wireframes',
            text: 'Wireframes were not included in the repository.',
            images: [],
          },
        ],

        ui: [
          {
            title: 'Color Palette',
            colors: [
              { name: 'Primary Gradient', hex: '#ff00ca' },
              { name: 'Secondary Gradient', hex: '#0042cf' },
              { name: 'Container', hex: '#150639' },
              { name: 'Button', hex: '#0000ff' },
              { name: 'Text Area', hex: '#ffffff' },
            ],
          },
          {
            title: 'Typography',
            text: 'The interface uses a sans-serif font family, with monospace typography for the note text area.',
          },
          {
            title: 'Interface Design',
            list: [
              'Centered note application container',
              'Title input field',
              'Add button with hover interaction',
              'Note text area',
              'Dropdown for note titles',
              'Trash icon using Bootstrap Icons',
              'Responsive layout for screens below 600px',
            ],
            images: [],
          },
        ],

        prototype: [
          {
            title: 'Interactive Prototype',
            text: 'A Figma prototype was not available. The repository contains a basic implemented interface with JavaScript interactions.',
          },
          {
            title: 'Usability Testing',
            text: 'Usability testing details were not documented.',
          },
          {
            title: 'Design Improvements',
            list: [
              'Improve note organization',
              'Make the dropdown support selecting and viewing saved notes',
              'Provide clearer feedback after adding a note',
              'Improve the delete interaction',
            ],
          },
        ],

        development: [
          {
            title: 'Technology Stack',
            list: [
              'HTML5 for application structure',
              'CSS3 for layout and styling',
              'JavaScript for interactive functionality',
              'Local Storage for browser-based data storage',
              'Bootstrap Icons for the trash icon',
            ],
          },
          {
            title: 'Functionality & Implementation',
            list: [
              'Capture title and note text using DOM elements',
              'Validate empty title and note fields',
              'Display an alert when required fields are empty',
              'Store title and text using localStorage',
              'Dynamically create dropdown options for entered titles',
              'Add hover interaction to the Add button',
            ],
          },
          {
            title: 'Potential Improvements',
            list: [
              'Store multiple notes as separate records',
              'Load selected notes from the dropdown',
              'Implement note editing and deletion',
              'Add automatic saving',
              'Add empty-state and success feedback',
              'Improve keyboard accessibility',
            ],
          },
        ],

        deployment: [
          {
            title: 'Testing',
            text: 'Formal browser compatibility and cross-device testing details were not documented.',
          },
          {
            title: 'Deployment',
            text: 'A live deployment URL was not available in the inspected repository files.',
          },
        ],

        conclusion: [
          {
            title: 'Challenges & Solutions',
            text: 'The project explores capturing user input, validating fields, updating the interface dynamically, and storing data in browser localStorage.',
          },
          {
            title: 'Key Learnings',
            list: [
              'JavaScript DOM manipulation',
              'Handling user input and form validation',
              'Using browser localStorage',
              'Creating responsive layouts with CSS',
              'Implementing interactive UI elements',
            ],
          },
          {
            title: 'Future Improvements',
            list: [
              'Complete CRUD functionality',
              'Multiple note management',
              'Search and filter notes',
              'Edit and delete notes',
              'Improved responsive UI',
              'Enhanced accessibility and usability',
            ],
          },
        ],
      },
    },
  },
 {
  slug: 'cheerakuzhy-fuels-republic-day',
  name: 'Republic Day Poster — Cheerakuzhy Fuels',
  image: '/images/graphic-design/cheerakuzhy-fuels-republic-day.png',
  description:
    'Social media poster for Cheerakuzhy Fuels, an HP fuel station, created as a Republic Day greeting for 26th January.',
  categories: ['Graphic Design', 'Freelance'],
  graphicType: 'Social Media Design',
  color: '#f97316',
  year: '2025',                       // TODO: confirm the year it was posted
  featured: false,

  artworks: [
    {
      src: '/images/graphic-design/cheerakuzhy-fuels-republic-day.png',
      alt: 'Happy Republic Day poster for Cheerakuzhy Fuels showing the Indian flag flying in front of India Gate',
      width: 1080,                    // TODO: real pixel width of your file
      height: 1350,                   // TODO: real pixel height of your file
      caption: 'Republic Day greeting · 26th January',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],                        // TODO: e.g. ['Photoshop', 'Illustrator'], only what you used

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A Republic Day social media poster designed for Cheerakuzhy Fuels, an HP fuel station, as a client project.',
        },
        { title: 'Client', list: ['Cheerakuzhy Fuels (HP fuel station)'] },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'A patriotic, celebratory look built around the Indian flag and India Gate, with a soft sky-blue background and tricolor accents.',
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            '**Header:** a tricolor banner across the top',
            '**Headline:** "Happy Republic Day" with the date, 26th January, and a short tagline',
            '**Focal point:** the Indian flag flying in front of India Gate',
            '**Branding:** a blue footer panel in the bottom-right corner with the HP logo and the fuel station name',
          ],
        },
      ],

      // gObjectives, gInspiration, gProcess, gStyle, gOutcome:
      // add only when you have real details, for example:
      // gStyle: [
      //   { title: 'Color Palette', colors: [{ name: 'Saffron', hex: '#TODO' }] },
      //   { title: 'Typography System', fonts: [{ name: 'TODO', usage: 'Headline' }] },
      // ],
    },
  },
},
  {
  slug: 'cheerakuzhy-fuels-festival-posters',
  name: 'Cheerakuzhy Fuels — Festival Posters',
  image: '/images/graphic-design/Merry-Christmas-HappyNewYear-Post.png',   // cover: pick the stronger of the two
  description:
    'Festival greeting posters for Cheerakuzhy Fuels, an HP fuel station, created for Republic Day and Christmas & New Year.',
  categories: ['Graphic Design', 'Freelance'],
  graphicType: 'Social Media Design',
  color: '#f97316',
  year: '2025',                       // TODO: confirm the year
  featured: false,

  artworks: [
    {
      src: '/images/graphic-design/Merry-Christmas-HappyNewYear-Post.png',
      alt: 'Happy Republic Day poster showing the Indian flag flying in front of India Gate',
      width: 1080,                    // TODO: real pixel size of the file
      height: 1350,
      caption: 'Republic Day · 26th January',
    },

  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],                        // TODO: only what you used, e.g. ['Photoshop', 'Illustrator']

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A set of festival greeting posters for Cheerakuzhy Fuels, an HP fuel station, made for social media as client work.',
        },
        { title: 'Client', list: ['Cheerakuzhy Fuels (HP fuel station)'] },
        { title: 'Posters', list: ['Republic Day, 26th January', 'Christmas & Happy New Year'] },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          list: [
            '**Republic Day:** a patriotic look built around the Indian flag and India Gate, with a soft sky-blue background and tricolor accents',
            '**Christmas:** a warm, festive look with a rose-pink gradient, layered pine-tree silhouettes, snowflakes, and Santa with a reindeer as the focal point',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            '**Republic Day:** headline and date at the top, the flag and India Gate as the focal point, branding panel in the bottom-right corner',
            '**Christmas:** greeting headline in the upper half, a short message beneath it, and Santa with the reindeer on a hill in the lower center',
            'Portrait format for social media feeds',
          ],
        },
      ],

      // gObjectives, gInspiration, gProcess, gStyle, gOutcome:
      // add only when you have real details.
    },
  },
},

{
  slug: 'save-the-nikkah-date',
  name: 'Save the Nikkah Date',
  image: '/images/graphic-design/nikkah-poster.png',
  description:
    'An elegant Nikkah date announcement design featuring traditional Islamic-inspired decorative elements, golden typography and a deep plum background.',
  categories: ['Graphic Design'],
  graphicType: 'Typography & Creative Graphics',
  color: '#321333',
  year: '2025',
  featured: false,

  artworks: [
    {
      src: '/images/graphic-design/nikkah-poster.png',
      alt: 'Save the Nikkah Date invitation for Fasna and Abdul Salim, featuring gold typography, Islamic ornamental patterns and a deep plum background.',
      width: 573,
      height: 803,
      caption: 'Save the Nikkah Date — Fasna & Abdul Salim',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A traditional and elegant Save the Nikkah Date invitation designed to announce the upcoming wedding celebration of Fasna and Abdul Salim.',
        },
        {
          title: 'Project Details',
          list: [
            'Design Type: Nikkah Date Announcement',
            'Names: Fasna & Abdul Salim',
            'Date: 27th July 2025',
            'Day: Sunday',
            'Time: 11:00 AM',
          ],
        },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'The visual direction focuses on elegance, tradition and simplicity, combining Islamic-inspired ornamental patterns with a rich plum background and warm golden typography.',
        },
        {
          title: 'Design Approach',
          list: [
            'Elegant and traditional visual style',
            'Islamic-inspired decorative ornaments',
            'Gold-colored typography for a premium appearance',
            'Deep plum background for contrast',
            'Romantic handwritten lettering for the main announcement',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            'Arabic Bismillah positioned at the top',
            'Decorative golden patterns framing the corners',
            'Central Save the Nikkah Date headline',
            'Couple names highlighted using elegant script typography',
            'Event date and time placed near the bottom',
            'Portrait-oriented invitation layout',
          ],
        },
      ],

      gStyle: [
        {
          title: 'Color Palette',
          colors: [
            { name: 'Deep Plum', hex: '#240D27' },
            { name: 'Antique Gold', hex: '#B58A55' },
            { name: 'Warm Gold', hex: '#D2A66B' },
            { name: 'Soft White', hex: '#F5EDF5' },
          ],
        },
        {
          title: 'Typography',
          list: [
            'Elegant script typography for the couple names',
            'Handwritten display lettering for the main headline',
            'Traditional Arabic typography for Bismillah',
            'Clean sans-serif typography for event details',
          ],
        },
      ],

      gOutcome: [
        {
          title: 'Final Outcome',
          text: 'A refined Nikkah date announcement that combines traditional Islamic-inspired decoration, elegant typography and a warm gold-on-plum color palette.',
          images: [
            '/images/graphic-design/nikkah-poster.png',
          ],
        },
      ],
    },
  },
},

{
  slug: 'webforges-website-development-posters',
  name: 'WebForges — Promotional Designs',
  image: '/images/graphic-design/Webforges-Services-Post.png',
  description:
    'A collection of promotional graphic designs for WebForges, communicating website development services, responsive design and digital solutions through clean layouts and bold yellow-and-black visuals.',
  categories: ['Graphic Design'],
  graphicType: 'Advertising Creatives',
  color: '#F6BC17',
  year: '2025',
  featured: false,

  artworks: [
    {
      src: '/images/graphic-design/Webforges-Services-Post.png',
      alt: 'WebForges website development promotional poster featuring a website illustration, yellow and black typography, and responsive design messaging.',
      width: 542,
      height: 686,
      caption: 'Website Development Promotion',
    },
    {
      src: '/images/graphic-design/Webforges-Services-Post-2.png',
      alt: 'WebForges promotional graphic presenting website development, redesign, maintenance and ecommerce services.',
      width: 572,
      height: 697,
      caption: 'Website Services Promotion',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A promotional graphic design collection created for WebForges to introduce its website development services and communicate the value of having a professional online presence.',
        },
        {
          title: 'Client / Brand',
          list: [
            'WebForges',
            'Website: https://dev.webforges.site',
          ],
        },
        {
          title: 'Design Deliverables',
          list: [
            'Website development promotional poster',
            'Website services promotional poster',
            'Digital marketing graphics',
          ],
        },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'The visual direction focuses on simplicity, clarity and a friendly digital identity. Yellow is used as the main brand accent, supported by white backgrounds, dark typography and website-related illustrations.',
        },
        {
          title: 'Design Approach',
          list: [
            'Clean and approachable visual style',
            'Bold headlines to communicate key messages',
            'Website illustrations to explain services visually',
            'Yellow accents for brand recognition',
            'Clear presentation of services and contact information',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            'Large website development headline',
            'Website illustration as the main visual element',
            'Supporting message about responsive design',
            'Service cards highlighting website solutions',
            'Contact information and website URL positioned at the bottom',
            'Portrait-oriented promotional layouts',
          ],
        },
      ],

      gStyle: [
        {
          title: 'Color Palette',
          colors: [
            { name: 'WebForges Yellow', hex: '#F6BC17' },
            { name: 'White', hex: '#FFFFFF' },
            { name: 'Dark Charcoal', hex: '#262626' },
            { name: 'Light Gray', hex: '#F4F4F4' },
          ],
        },
        {
          title: 'Typography & Visual Elements',
          list: [
            'Bold sans-serif display typography',
            'Readable supporting text',
            'Yellow and dark text contrast',
            'Website and coding illustrations',
            'Rounded service cards and outlined elements',
          ],
        },
      ],

      gOutcome: [
        {
          title: 'Final Designs',
          text: 'Two promotional graphics presenting WebForges website development capabilities, responsive design approach and available digital services.',
          images: [
            '/images/graphic-design/Webforges-Services-Post.png',
            '/images/graphic-design/Webforges-Services-Post-2.png',
          ],
        },
      ],
    },
  },
},


{
  slug: 'cheerakuzhy-fuels-christmas-new-year-campaign',
  name: 'Cheerakuzhy Fuels — Christmas & New Year Campaign',
  image: '/images/graphic-design/xmas-newyear-offer-flex.png',
  description:
    'A festive promotional design collection for Cheerakuzhy Fuels, combining Christmas greetings, New Year celebrations and a seasonal customer reward campaign through vibrant red, black and gold visuals.',
  categories: ['Graphic Design', 'Freelance'],
  graphicType: 'Promotional Graphics',
  color: '#B50912',
  year: '2025',
  featured: false,

  artworks: [
    {
      src: '/images/graphic-design/xmas-newyear-offer-flex.png',
      alt: 'Cheerakuzhy Fuels Christmas and New Year 2025-26 promotional poster with a red background, Christmas gift box, Santa Claus and festive decorations.',
      width: 547,
      height: 543,
      caption: 'Christmas & New Year — Festival Promotion',
    },
    {
      src: '/images/graphic-design/xmas-newyear-offer-Post.png',
      alt: 'Cheerakuzhy Fuels 101 prizes Christmas campaign poster featuring promotional details, Santa Claus, grand prizes and daily winners.',
      width: 467,
      height: 830,
      caption: '101 Prizes — Customer Reward Campaign',
    },
    {
      src: '/images/graphic-design/xmas-newyear-offer-card.png',
      alt: 'Cheerakuzhy Fuels Christmas greeting artwork featuring Santa Claus, Christmas tree decorations, ornaments and a festive white background.',
      width: 557,
      height: 396,
      caption: 'Christmas Greeting Creative',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A Christmas and New Year promotional design collection created for Cheerakuzhy Fuels, an HP fuel station. The campaign combines festive greetings with a seasonal customer reward promotion for the 2025–26 celebration.',
        },
        {
          title: 'Client',
          list: [
            'Cheerakuzhy Fuels',
            'HP Fuel Station',
          ],
        },
        {
          title: 'Design Deliverables',
          list: [
            'Christmas and New Year promotional poster',
            '101 Prizes customer reward campaign poster',
            'Christmas greeting creative',
          ],
        },
        {
          title: 'Campaign Period',
          text: 'December 1–31, 2025',
        },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'The campaign uses a festive visual direction with rich red and black backgrounds, golden accents, Christmas illustrations and prominent brand placement to create a recognizable seasonal identity.',
        },
        {
          title: 'Design Approach',
          list: [
            'Festive Christmas and New Year theme',
            'Red and gold color combinations',
            'Santa Claus, reindeer and gift illustrations',
            'Strong promotional headlines',
            'Clear presentation of campaign information',
            'Consistent Cheerakuzhy Fuels branding',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            'Christmas poster: central gift box with greeting typography and festive decorations',
            'Campaign poster: structured information sections highlighting the 101-prize promotion',
            'Christmas greeting: Santa Claus and Christmas tree decorations as the main visual elements',
            'Brand logo positioned prominently',
            'Portrait and landscape compositions for different promotional creatives',
          ],
        },
      ],

      gStyle: [
        {
          title: 'Color Palette',
          colors: [
            { name: 'Christmas Red', hex: '#B50912' },
            { name: 'Deep Black', hex: '#080808' },
            { name: 'Festive Gold', hex: '#E9B83F' },
            { name: 'Warm White', hex: '#FFF8EF' },
            { name: 'Dark Green', hex: '#17452B' },
          ],
        },
        {
          title: 'Visual Elements',
          list: [
            'Bold Malayalam and English typography',
            'Christmas trees and ornaments',
            'Santa Claus and reindeer illustrations',
            'Gift boxes and golden decorations',
            'Promotional information panels',
            'Brand logo and contact details',
          ],
        },
      ],

      gOutcome: [
        {
          title: 'Final Designs',
          text: 'A three-piece festive campaign collection presenting Christmas greetings, seasonal promotional information and customer reward messaging for Cheerakuzhy Fuels.',
          images: [
            '/images/graphic-design/xmas-newyear-offer-flex.png',
            '/images/graphic-design/xmas-newyear-offer-Post.png',
            '/images/graphic-design/xmas-newyear-offer-card.png',
          ],
        },
      ],
    },
  },
},

{
  slug: 'webforges-website-design-poster',
  name: 'WebForges — Website Design Poster',
  image: '/images/graphic-design/Webforges-Services-Post-3.png',
  description:
    'A promotional poster for WebForges highlighting website design services through bold typography, a modern laptop mockup and a distinctive green visual theme.',
  categories: ['Graphic Design'],
  graphicType: 'Branding & Visual Identity',
  color: '#075B35',
  year: 'Not specified',
  featured: true,

  artworks: [
    {
      src: '/images/graphic-design/Webforges-Services-Post-3.png',
      alt: 'WebForges website design promotional poster featuring bold black and white typography, a green background and laptop mockup displaying design work.',
      width: 726,
      height: 1050,
      caption: 'Website Design — Promotional Poster',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A promotional poster designed for WebForges to showcase its website design services and encourage potential clients to explore the brand online.',
        },
        {
          title: 'Client / Brand',
          list: [
            'WebForges',
            'Website: https://dev.webforges.site',
          ],
        },
        {
          title: 'Design Deliverable',
          list: [
            'Website Design Promotional Poster',
          ],
        },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'The visual concept uses a modern digital-agency aesthetic, combining a rich green background, bold typography and a laptop mockup to communicate website design services.',
        },
        {
          title: 'Design Approach',
          list: [
            'Minimal and modern visual style',
            'Strong website design headline',
            'Green background for visual identity',
            'Laptop mockup showcasing website design visuals',
            'Clear call-to-action directing viewers to the website',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            'Large WEBSITE headline at the top',
            'DESIGN headline positioned over the green visual area',
            'Laptop mockup as the main focal point',
            'Abstract 3D decorative element',
            'Get in Touch call-to-action',
            'Website URL and brand logo placement',
            'Portrait-oriented poster layout',
          ],
        },
      ],

      gStyle: [
        {
          title: 'Color Palette',
          colors: [
            { name: 'Deep Green', hex: '#075B35' },
            { name: 'Black', hex: '#080808' },
            { name: 'White', hex: '#FFFFFF' },
            { name: 'Light Green', hex: '#D8E9CE' },
          ],
        },
        {
          title: 'Typography & Visual Elements',
          list: [
            'Bold sans-serif display typography',
            'High-contrast black and white text',
            'Laptop and website design mockup',
            'Minimal decorative 3D element',
            'Clean call-to-action component',
          ],
        },
      ],

      gOutcome: [
        {
          title: 'Final Design',
          text: 'A modern promotional poster that communicates WebForges website design services through a clear headline, digital mockup and recognizable green visual identity.',
          images: [
            '/images/graphic-design/Webforges-Services-Post-3.png',
          ],
        },
      ],
    },
  },
},

{
  slug: 'webforges-website-services-poster',
  name: 'WebForges — Website Services Poster',
  image: '/images/graphic-design/Webforges-Services-Post-4.png',
  description:
    'A modern promotional poster for WebForges showcasing professional website services through bold typography, glowing green visuals and a minimal dark aesthetic.',
  categories: ['Graphic Design'],
  graphicType: 'Advertising Creatives',
  color: '#08D65B',
  year: 'Not specified',
  featured: true,

  artworks: [
    {
      src: '/images/graphic-design/Webforges-Services-Post-4.png',
      alt: 'WebForges professional website services poster with a black background, glowing green graphics, English and Malayalam typography, and website service information.',
      width: 677,
      height: 837,
      caption: 'Professional Website Services — Promotional Poster',
    },
    {
      src: '/images/graphic-design/Webforges-Services-Post-5-Ad.png',
      alt: 'WebForges professional website services poster with a black background, glowing green graphics, English and Malayalam typography, and website service information.',
      width: 677,
      height: 837,
      caption: 'Professional Website Services — Promotional Poster',
    },
  ],

  caseStudy: {
    role: 'Graphic Designer',
    tools: [],

    sections: {
      gIntro: [
        {
          title: 'About the Project',
          text: 'A promotional graphic designed for WebForges to introduce its professional website development services and encourage potential clients to get in touch.',
        },
        {
          title: 'Client / Brand',
          list: [
            'WebForges',
            'Website: https://dev.webforges.site',
          ],
        },
        {
          title: 'Design Deliverable',
          list: [
            'Website Services Promotional Poster',
          ],
        },
      ],

      gDirection: [
        {
          title: 'Creative Direction',
          text: 'The design follows a bold, modern digital aesthetic using a dark background, vibrant green glowing elements and bilingual messaging to communicate website services.',
        },
        {
          title: 'Design Approach',
          list: [
            'Dark and minimal visual direction',
            'Neon green accent effects',
            'Clear promotional headline',
            'English and Malayalam typography',
            'Service-focused content presentation',
            'Visible contact details and website URL',
          ],
        },
      ],

      gComposition: [
        {
          title: 'Visual Composition',
          list: [
            'Large headline in the upper section',
            'Glowing green abstract graphics as visual accents',
            'Website services and descriptions arranged in the center',
            'Arrow graphics highlighting key visual elements',
            'Malayalam promotional message near the bottom',
            'Contact number and website URL in the footer',
            'Portrait-oriented poster layout',
          ],
        },
      ],

      gStyle: [
        {
          title: 'Color Palette',
          colors: [
            { name: 'Black', hex: '#101010' },
            { name: 'Neon Green', hex: '#08D65B' },
            { name: 'Bright Green', hex: '#00FF50' },
            { name: 'White', hex: '#FFFFFF' },
            { name: 'Gray', hex: '#888888' },
          ],
        },
        {
          title: 'Typography & Visual Elements',
          list: [
            'Clean sans-serif headline typography',
            'Malayalam display typography',
            'Glowing green abstract effects',
            'Minimal line separators',
            'Directional arrow graphics',
          ],
        },
      ],

      gOutcome: [
        {
          title: 'Final Design',
          text: 'A dark-themed promotional poster presenting WebForges website services with strong visual contrast, bilingual communication and clear contact information.',
          images: [
            '/images/graphic-design/Webforges-Services-Post-4.png',
            '/images/graphic-design/Webforges-Services-Post-5-Ad.png',
          ],
        },
      ],
    },
  },
},

];

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Toolkit', href: '#freetools' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const hasCaseStudy = (p: Project) =>
  p.categories.includes('UI/UX') || !!p.caseStudy || !!p.artworks?.length;

export const isGraphic = (p: Project) => p.categories.includes('Graphic Design');