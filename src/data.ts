export const profile = {
  name: 'Nagavaralakshmi Marneedi',
  firstName: 'Lakshmi',
  shortName: 'Lakshmi Marneedi',
  role: 'Senior Frontend Developer',
  location: 'Hyderabad, India',
  email: 'lakshmimarneedi34@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshmi-marneedi',
  github: 'https://github.com/LakshmiMarneedi34',
  resume: '/Lakshmi_Marneedi_Senior_Frontend_Developer_Resume.pdf',
  // Put your photo at public/profile.jpg. Until then, your initials are shown.
  photo: '/profile.jpg',
};

export const about = {
  years: 5,
  summary:
    'Frontend developer with five years of experience building enterprise web applications in React, TypeScript and Redux Toolkit. Focused on reusable component architecture, state management, API integration, performance and accessibility. Comfortable with testing (Jest, React Testing Library, Playwright), 3D visualization with Three.js, and backend work in Go and MongoDB.',
};

export interface Role {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export const roles: Role[] = [
  {
    company: 'Tectoro Consulting',
    title: 'Frontend Developer',
    start: 'Aug 2025',
    end: 'Present',
    location: 'Hyderabad',
    highlights: [
      'Build and maintain enterprise React and TypeScript applications with Redux Toolkit and RTK Query.',
      'Design reusable components and shared patterns, and review teammates’ code.',
      'Work with product, design and backend teams to turn Figma designs into responsive UI.',
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Three.js', 'Go'],
  },
  {
    company: 'Kitaab Technologies',
    title: 'Software Development Engineer',
    start: 'Dec 2023',
    end: 'Jun 2025',
    location: 'Hyderabad',
    highlights: [
      'Built a themed component library that cut development time by 40%.',
      'Reduced redundant API calls by 60% with RTK Query caching.',
      'Led code reviews and wrote unit, integration and end-to-end tests.',
    ],
    stack: ['React', 'TypeScript', 'PrimeReact', 'AG Grid', 'Jest', 'Playwright'],
  },
  {
    company: 'Dhatsol IT Solutions',
    title: 'Junior Software Engineer',
    start: 'Nov 2021',
    end: 'Nov 2023',
    location: 'Hyderabad',
    highlights: [
      'Started my career building responsive React modules for a healthcare web app.',
      'Created reusable form and table components shared across the product.',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS'],
  },
];

export const skillGroups: { name: string; items: string[] }[] = [
  { name: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Go'] },
  { name: 'Frameworks and libraries', items: ['React', 'Redux Toolkit', 'RTK Query', 'React Router', 'Formik', 'Three.js'] },
  { name: 'Styling', items: ['Tailwind CSS', 'SCSS', 'Material UI', 'PrimeReact', 'Bootstrap'] },
  { name: 'Testing', items: ['Jest', 'React Testing Library', 'Playwright', 'MSW'] },
  { name: 'Tools', items: ['Git', 'Vite', 'Webpack', 'Figma', 'Claude Code', 'Cursor'] },
];
