export const personal = {
  name: 'Lakshmi Karthik',
  title: 'Artificial Intelligence Student',
  tagline: 'Full-Stack Developer · Problem Solver · Builder',
  intro:
    'Passionate Artificial Intelligence student focused on building practical software solutions, solving real-world problems, and continuously improving skills in software development, data structures, algorithms, and emerging technologies.',
  location: 'Vijayawada, India',
  email: 'lakshmikarthik9999@example.com',
  github: 'https://github.com/PLKarthik-AI',
  linkedin: 'https://www.linkedin.com/in/p-lakshmi-karthik-a6b324372',
  resumeUrl: 'https://docs.google.com/document/d/1JXlKktFz_p8uIQln9Z_fh41LvUc8c8JU/edit?usp=sharing&ouid=100868567286818852136&rtpof=true&sd=true',
  avatar: '/avatar.jpg.jpeg',
}

export const stats = [
  { label: 'Years Learning', value: 3, suffix: '+' },
  { label: 'Projects Built', value: 4, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Hackathons', value: 4, suffix: '+' },
]

export const about = {
  bio: "I'm a third-year Artificial Intelligence & Machine Learning student with a deep passion for software engineering and problem-solving. I thrive at the intersection of elegant code and real-world impact — building tools that actually help people.",
  education: "B.Tech in Artificial Intelligence & Machine Learning — graduating 2028",
  interests: ['Full-Stack Web Development', 'System Design', 'Open Source', 'Competitive Programming'],
  building: ['Developer tools', 'Student productivity apps', 'APIs and microservices'],
  objective:
    'Seeking a challenging internship or entry-level role where I can contribute meaningfully while continuing to grow as an engineer.',
}

export const education = [
  {
    degree: 'Bachelor of Technology — Artificial Intelligence & Machine Learning',
    institution: 'NRI Institute of Technology',
    location: 'Agiripalli, India',
    period: '2024 – 2028',
    cgpa: '7.4 / 10',
    achievements: [
      'Best Project Award — Software Engineering Lab',
      'Active member, Open Source Club',
    ],
  },
  {
    degree: 'Class XII — Science (MPC)',
    institution: 'SARADA Junior College',
    location: 'Vijayawada, India',
    period: '2022 – 2024',
    cgpa: '83.3%',
    achievements: ['School topper in Computer Science', 'Science Exhibition Winner'],
  },
]

export const skills = {
  languages: [
    { name: 'Python', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'Java', level: 'Intermediate' },
    { name: 'C', level: 'Intermediate' },
    { name: 'SQL', level: 'Intermediate' },
    { name: 'TypeScript', level: 'Familiar' },
  ],
  web: [
    { name: 'React', level: 'Advanced' },
    { name: 'Node.js', level: 'Intermediate' },
    { name: 'Express.js', level: 'Intermediate' },
    { name: 'HTML / CSS', level: 'Advanced' },
    { name: 'Tailwind CSS', level: 'Advanced' },
    { name: 'REST APIs', level: 'Intermediate' },
  ],
  databases: [
    { name: 'MongoDB', level: 'Intermediate' },
    { name: 'MySQL', level: 'Intermediate' },
    { name: 'SQLite', level: 'Familiar' },
  ],
  tools: [
    { name: 'Git & GitHub', level: 'Advanced' },
    { name: 'VS Code', level: 'Advanced' },
    { name: 'Firebase', level: 'Intermediate' },
    { name: 'Supabase', level: 'Familiar' },
  ],
  cs: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
  ],
}

export const projects = [
  {
    title: 'SurviveIt',
    subtitle: 'Offline Travel Safety App',
    description:
      'An offline-first travel safety application for trekkers, hikers, and travelers who lose internet connectivity. Keeps critical information accessible without a network.',
    problem: 'Travelers in remote areas lose access to maps, emergency contacts, and safety information when offline.',
    features: ['Offline maps via OpenStreetMap', 'Emergency SOS', 'Secure document storage', 'Trip planner', 'Offline resources', 'Emergency contacts'],
    tech: ['Flutter', 'Firebase', 'SQLite', 'OpenStreetMap'],
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&h=500&fit=crop&auto=format',
    github: 'https://github.com/PLKarthik-AI/offline-trek-buddy',
    demo: 'http://localhost:8081/',
    featured: true,
  },
  {
    title: 'Smart Resume Builder',
    subtitle: 'Web Application',
    description:
      'A web application that lets students create professional, ATS-friendly resumes from structured profile data using customizable templates with live preview and PDF export.',
    problem: 'Students struggle to format professional resumes that pass ATS filters and look polished.',
    features: ['Multiple resume templates', 'Live preview', 'PDF generation', 'Profile management', 'ATS-friendly output', 'Responsive UI'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=500&fit=crop&auto=format',
    github: 'https://github.com/PLKarthik-AI/smart-resume-analyze',
    demo: 'http://localhost:5173/',
    featured: true,
  },
  {
    title: 'AcademiaHub',
    subtitle: 'Academic Management Platform',
    description:
      'A student-focused academic management platform that centralizes profiles, achievements, certifications, announcements, attendance tracking, and department management.',
    problem: 'Academic information is scattered across multiple disconnected systems, hurting student experience.',
    features: ['Student profiles', 'Achievement tracking', 'Attendance', 'Results', 'Announcements', 'Department portal'],
    tech: ['React', 'Node.js', 'MongoDB', 'Supabase'],
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop&auto=format',
    github: 'https://github.com/PLKarthik-AI/AcademiaHub',
    featured: true,
  },
]

export const dsaTopics = [
  'Arrays & Strings',
  'Linked Lists',
  'Stacks & Queues',
  'Trees & BST',
  'Graphs & BFS/DFS',
  'Dynamic Programming',
  'Sorting & Searching',
  'Recursion & Backtracking',
  'Greedy Algorithms',
  'Hashing',
  'Heaps',
  'Tries',
]

export const certifications = [
  {
    name: 'The Web Developer Bootcamp',
    org: 'Udemy',
    date: 'March 2024',
    skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    credentialUrl: '#',
  },
  {
    name: 'Data Structures & Algorithms',
    org: 'Coursera — UC San Diego',
    date: 'Jan 2024',
    skills: ['DSA', 'Python', 'Algorithm Design'],
    credentialUrl: '#',
  },
  {
    name: 'React — The Complete Guide',
    org: 'Udemy',
    date: 'Aug 2023',
    skills: ['React', 'Hooks', 'Redux', 'Next.js'],
    credentialUrl: '#',
  },
  {
    name: 'AWS Cloud Practitioner Essentials',
    org: 'AWS Training',
    date: 'Jun 2024',
    skills: ['Cloud Computing', 'AWS Services', 'IaaS', 'SaaS'],
    credentialUrl: '#',
  },
]

export const achievements = [
  {
    title: '2nd Place — Smart India Hackathon (Internal)',
    type: 'Hackathon',
    date: 'Oct 2023',
    description: 'Built a real-time disaster response coordination system within 24 hours.',
  },
  {
    title: 'Top 50 — CodeFest 2024',
    type: 'Competition',
    date: 'Feb 2024',
    description: 'Competitive programming contest with 2000+ participants across south India.',
  },
  {
    title: 'Best Project — Software Engineering Lab',
    type: 'Academic',
    date: 'May 2023',
    description: 'Awarded for AcademiaHub project demonstrating engineering principles in practice.',
  },
  {
    title: 'Open Source Contributor',
    type: 'Open Source',
    date: 'Ongoing',
    description: '6+ merged PRs in student-developer-focused open source repositories.',
  },
  {
    title: 'Workshop Facilitator — Git & GitHub',
    type: 'Leadership',
    date: 'Sep 2023',
    description: 'Conducted a workshop for 60+ junior students on version control fundamentals.',
  },
]

export const experience = [
  {
    company: 'Currently Seeking Opportunities',
    role: 'Software Engineering Intern',
    period: 'Open to offers',
    type: 'seeking',
    description: 'Actively looking for summer internships in software development, full-stack engineering, or product engineering roles.',
    tech: [],
  },
]

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
