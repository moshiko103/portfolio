/**
 * Portfolio content.
 *
 * Placeholders still to fill in:
 * - profile.email — your professional email address. It becomes a mailto link.
 * - profile.linkedin — your full LinkedIn profile URL. It becomes an external link.
 * Leave either value as an empty string until you are ready to publish it.
 *
 * Project screenshots:
 * 1. Save files in public/images/projects/ (see the README in that folder).
 * 2. Add them to the matching project's images array, for example:
 *    { src: "/images/projects/poker-night-01.png", alt: "Poker Night live table" }
 * The src path starts at the site root. Do not include "public".
 * An empty images array keeps the empty preview frame.
 */

export type ProjectImage = {
  src: string
  alt: string
}

export type ProjectLink = {
  label: string
  href: string
}

export type Technology = {
  name: string
  emphasis?: boolean
}

export type Project = {
  id: string
  category: string
  title: string
  summary: string
  story: string
  problem: string
  features: string[]
  technologies: Technology[]
  links: ProjectLink[]
  images: ProjectImage[]
}

export type Skill = {
  name: string
  emphasis?: boolean
}

export type SkillGroup = {
  title: string
  items: Skill[]
}

type Profile = {
  name: string
  role: string
  title: string
  github: string
  email: string
  linkedin: string
}

export const profile: Profile = {
  name: 'Moshiko Frastai',
  role: 'Junior Software Developer',
  title: 'Junior Software Developer | Web Developer',
  github: 'https://github.com/moshiko103',
  email: 'moshiko103@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moshiko-frastai-79561225a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'React', emphasis: true },
      { name: 'TypeScript', emphasis: true },
      { name: 'Bootstrap' },
    ],
  },
  {
    title: 'Backend & Security',
    items: [
      { name: 'Node.js', emphasis: true },
      { name: 'Express.js', emphasis: true },
      { name: 'EJS' },
      { name: 'Express Session' },
      { name: 'bcryptjs' },
    ],
  },
  {
    title: 'Programming',
    items: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C++' },
      { name: 'Swift' },
    ],
  },
  {
    title: 'Databases',
    items: [{ name: 'SQL' }, { name: 'MySQL', emphasis: true }, { name: 'Google Sheets' }],
  },
  {
    title: 'Tools & Technologies',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vite' },
      { name: 'Google Apps Script' },
      { name: 'Microsoft Access' },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'poker-night',
    category: 'Practical Project',
    title: 'Poker Night – Poker Game Management App',
    summary:
      'Poker Night is a poker game management application that helps groups organize poker sessions, track player balances, manage transactions, and review game history.',
    story:
      'This project was created to solve a real problem among my friends, who play poker in multiple groups and often struggled to organize their games, track player balances, and manage game sessions. I wanted to create one convenient application that would make poker night management easier, more organized, and more transparent.',
    problem:
      'Friends playing in several groups needed one place to organize a session, follow balances, and keep the history of the game.',
    features: [
      'Create a game and seat players with an initial buy-in',
      'Record additional buy-ins during the session',
      'Live table view of each player’s investment, buy-ins, and chips',
      'Session history and a personal buy-in history for each player',
      'Correct or cancel a buy-in while keeping the original record',
      'Record a player leaving mid-game with their remaining chips',
      'End the game and calculate each player’s profit or loss',
      'Show who pays whom to settle the final results',
      'Save the active game locally in the browser',
    ],
    technologies: [
      { name: 'React', emphasis: true },
      { name: 'TypeScript', emphasis: true },
      { name: 'Vite' },
    ],
    links: [
      { label: 'Live Demo', href: 'https://friendly-poker-night.netlify.app/' },
      { label: 'View Source Code', href: 'https://github.com/moshiko103/poker-night' },
    ],
    // Add screenshots here. Example:
    // { src: "/images/projects/poker-night-01.png", alt: "Poker Night live table" }
    images: [  
      {
      src: '/images/projects/poker-night-01.png',
      alt: 'Poker Night live table',
    },
    {
      src: '/images/projects/poker-night-02.png',
      alt: 'Poker Night game edit',
    },
    {
      src: '/images/projects/poker-night-03.png',
      alt: 'Poker Night game summary',
    },
  ],
  },
  {
    id: 'lash-booking',
    category: 'Practical Project',
    title: 'Lash Booking – Appointment Booking Website',
    summary:
      'A responsive business website with an integrated appointment booking system for a lash and brow beauty business.',
    story:
      'This project was developed for my partner, who was having difficulty promoting her beauty business and managing customer appointments efficiently, while also looking for ways to minimize operating costs. I built a dedicated website that helps showcase her work, makes it easier for potential customers to discover the business, and provides a convenient online appointment booking experience — all without the need for expensive server infrastructure or ongoing backend hosting costs.',
    problem:
      'The business needed an affordable way to establish an online presence, showcase its work, and let customers book appointments without extra back-and-forth — without taking on unnecessary infrastructure and hosting expenses, especially during the early stages of the business.',
    features: [
      'Business landing page with branding and visual content',
      'Work gallery with an image preview',
      'Contact and social links, including WhatsApp, phone, Instagram, Facebook, and Waze',
      'Hebrew, right-to-left interface',
      'Interactive calendar for choosing an appointment date',
      'Available time-slot selection',
      'Existing appointments are loaded so booked slots are not offered again',
      'Customer form for name, phone number, and optional notes, with client-side validation',
      'Booking summary before the appointment is submitted',
      'Google Sheets stores the appointments through Google Apps Script',
      'Email notification to the business owner when a new appointment is booked',
    ],
    technologies: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'Google Apps Script' },
      { name: 'Google Sheets' },
    ],
    links: [
      {
        label: 'Visit Website',
        href: 'https://michal-levi-eyelash-and-brow.netlify.app/booking',
      },
      { label: 'View Source Code', href: 'https://github.com/moshiko103/lash-booking' },
    ],
    // Add screenshots here. Example:
    // { src: "/images/projects/lash-booking-01.png", alt: "Lash Booking appointment calendar" }
    images: [
      {
        src: '/images/projects/lash-booking-01.png',
        alt: 'Lash Booking web',
      },
      {
        src: '/images/projects/lash-booking-02.png',
        alt: 'Lash Booking appointment calendar',
      },
      {
        src: '/images/projects/lash-booking-03.jpeg',
        alt: 'Bookings list in Google Sheets',
      },
    ],
  },


  {
    id: 'cyberspace',
    category: 'Academic Project',
    title: 'CyberSpace – Cybersecurity Learning Community',
    summary:
      'A cybersecurity learning community web application developed as a final project for a Server-Side Development course during my B.Sc. studies in Information Systems.',
    story:
      'The project was designed to provide hands-on experience and an in-depth understanding of server-side development technologies and concepts. Through building a cybersecurity learning platform, I gained practical experience in handling client requests, implementing server-side business logic, managing user sessions, integrating a relational database, and validating user input.',
    problem:
      'The goal was to apply academic knowledge in a practical project and gain a deeper understanding of how server-side web applications are structured, developed, and connected to relational databases.',
    features: [
      'User registration and login with password hashing',
      'Session-based authentication and access control',
      'Course creation, discovery, and enrollment',
      'Course rating system',
      'Community chat with user comments and editing',
      'Cybersecurity-focused polls and voting system',
      'MySQL relational database integration',
      'Server-side input validation and security protections',
    ],
    technologies: [
      { name: 'JavaScript' },
      { name: 'Node.js', emphasis: true },
      { name: 'Express.js', emphasis: true },
      { name: 'EJS' },
      { name: 'MySQL', emphasis: true },
      { name: 'bcryptjs' },
      { name: 'Express Session' },
    ],
    links: [
      {
        label: 'View Source Code',
        href: 'https://github.com/moshiko103/cyberspace',
      },
    ],
    images: [
      {
        src: '/images/projects/cyberspace-03.jpg',
        alt: 'cyberspace web',
      },
      {
        src: '/images/projects/cyberspace-02.jpg',
        alt: 'cyberspace surveys',
      },
      {
        src: '/images/projects/cyberspace-01.jpg',
        alt: 'cyberspace chat',
      },
    ],
  },

]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const
