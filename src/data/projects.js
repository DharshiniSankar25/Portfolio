// image: put a screenshot in public/ and set e.g. '/musiccue.png'
const gh = 'https://github.com/DharshiniSankar25/'

export const projects = [
  {
    name: 'MusicCue',
    featured: true,
    type: 'Location-Based Music Sharing Platform',
    description: 'MusicCue is a location-based music-sharing platform that allows users to associate songs with physical locations and discover music through an interactive map. Users can leave musical footprints by adding songs and artists to locations, allowing others to explore the music connected to different places.',
    features: ['Interactive map using Leaflet', 'Location-based song sharing', 'User registration and login', 'JWT-based authentication', 'Protected API routes', 'Password hashing with bcrypt', 'API rate limiting', 'PostgreSQL database'],
    tech: ['React', 'Tailwind CSS', 'React Router', 'Axios', 'Leaflet', 'Node.js', 'Express.js', 'PostgreSQL', 'NeonDB', 'JWT', 'bcrypt'],
    live: 'https://musiccue.netlify.app/',
    github: 'https://github.com/DharshiniSankar25/MusicCue',
    caseStudy: '/projects/musiccue',
    image: '',
  },
  {
    name: 'AutoMail',
    type: 'Email Automation Application',
    description: 'An email automation application designed to simplify repetitive communication. It allows teachers to select preconfigured recipients, use predefined email templates and distribute generated certificates as PDF attachments.',
    features: ['Preconfigured recipient selection', 'Predefined email templates', 'Email preparation and sending', 'Template-based certificates', 'PDF attachments'],
    tech: [], // add verified technologies
    github: 'https://github.com/DharshiniSankar25/Automail' + 'Automail',
    image: '',
  },
  {
    name: 'Agri-Connect Hub',
    type: 'Startup Services Website',
    description: 'A static TypeScript-based website developed for a startup to showcase and organize its service offerings through a dedicated online interface.',
    tech: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    live: 'https://agri-connect-hub.vercel.app/',
    github: 'https://github.com/DharshiniSankar25/Agri-Connect',
    image: '',
  },
  {
    name: 'Monty Hall Simulator',
    type: 'Interactive Mathematical Simulator',
    description: 'An interactive simulator built to demonstrate the Monty Hall problem and explore how switching or retaining an initial choice affects the probability of winning.',
    features: ['Three-door selection', 'Host reveals a losing door', 'Switch or stay', 'Shows the difference between strategies'],
    tech: ['React', 'JavaScript', 'Vite'],
    live: 'https://monty-hall-psi-seven.vercel.app/',
    github: 'https://github.com/DharshiniSankar25/MontyHall',
    image: '',
  },
  {
    name: 'Flora-pedia',
    collaborative: true,
    type: 'Researcher Portfolio Website',
    description: 'Contributed to a collaborative React-based researcher portfolio website by implementing the Articles and Training pages.',
    tech: ['React'],
    live: 'https://flora-pedia.com/',
    github: 'https://github.com/A-Muthurama/blog_project', 
    image: '',
  },
]
