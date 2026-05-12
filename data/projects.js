import portfolioImage from '../assets/project-portfolio.svg';
import weatherImage from '../assets/project-weather.svg';
import studentImage from '../assets/project-student.svg';
import taskImage from '../assets/project-task.svg';

export const projects = [
  {
    title: 'Portfolio Website',
    description: 'A modern developer portfolio with smooth animations, responsive layouts, and theme persistence.',
    tech: ['React', 'Tailwind', 'Vite', 'Framer Motion'],
    github: 'https://github.com/thrisha1327-tech/portfolio',
    demo: 'https://thrisha1327-tech.github.io/portfolio',
    category: 'Portfolio',
    year: '2026',
    image: portfolioImage,
  },
  {
    title: 'Weather App',
    description: 'Interactive weather dashboard with geolocation, forecast insights, and animated weather cards.',
    tech: ['React', 'API', 'CSS', 'Async'],
    github: 'https://github.com/thrisha1327-tech/weather-app',
    demo: 'https://weather.thrisha1327-tech.com',
    category: 'Web App',
    year: '2025',
    image: weatherImage,
  },
  {
    title: 'Student Management System',
    description: 'A secure admin portal for student records, attendance tracking, and academic performance metrics.',
    tech: ['Java', 'Spring', 'SQL', 'REST'],
    github: 'https://github.com/thrisha1327-tech/student-management',
    demo: 'https://student.thrisha1327-tech.com',
    category: 'System',
    year: '2026',
    image: studentImage,
  },
 
];
