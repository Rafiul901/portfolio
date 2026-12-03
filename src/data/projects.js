import rentnestImg from '../assets/rentnest.png';
import swiftdropImg from '../assets/swiftdrop.png';
import replateImg from '../assets/2.png';

// Add your client repository URL to "github" for each project.
// While it is '', the details page shows "GitHub link coming soon".
export const projects = [
  {
    slug: 'rentnest',
    name: 'RentNest',
    image: rentnestImg,
    summary: 'Rental marketplace where tenants find properties, request rentals and pay, and landlords manage listings.',
    description: 'RentNest is a modern rental marketplace web application where tenants can browse properties, submit rental requests, make payments, and manage their rental history. Landlords can manage their properties and rental requests through a dedicated dashboard. This is the frontend, built with Next.js and TypeScript and connected to the RentNest backend API.',
    liveLink: 'https://rentnest-app-theta.vercel.app/',
    github: '',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    challenges: [
      { title: 'Separate tenant and landlord flows', description: 'Organising pages and actions so tenants and landlords each see what is relevant to their role.' },
      { title: 'Connecting to the backend API', description: 'Keeping the interface in step with API data, including loading, empty and error states.' },
      { title: 'Rental request and payment journey', description: 'Making the path from browsing a property to requesting and paying for it clear to follow.' },
    ],
    improvements: ['Advanced search and map-based property discovery', 'Reviews and ratings for properties and landlords', 'In-app messaging and notifications'],
  },
  {
    slug: 'swiftdrop',
    name: 'SwiftDrop',
    image: swiftdropImg,
    summary: 'Courier and logistics platform with dashboards for customers, delivery agents and administrators.',
    description: 'SwiftDrop is a full-stack courier and logistics management application. It provides separate dashboards for customers, delivery agents, and administrators to manage parcel deliveries, tracking, and payments.',
    liveLink: 'https://project-7-teal.vercel.app/',
    github: '',
    techStack: ['Next.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma'],
    challenges: [
      { title: 'Role-based dashboards', description: 'Giving customers, delivery agents and administrators their own views and permissions.' },
      { title: 'Parcel status tracking', description: 'Keeping each delivery status consistent across all three dashboards.' },
      { title: 'Relational data modelling', description: 'Structuring users, parcels, deliveries and payments in PostgreSQL with Prisma.' },
    ],
    improvements: ['Live map tracking for delivery agents', 'SMS and email delivery notifications', 'Analytics and exportable reports for administrators'],
  },
  {
    slug: 'replate',
    name: 'RePlate',
    image: replateImg,
    summary: 'Food donation platform connecting restaurants with charities to reduce food waste.',
    description: 'A food donation platform that bridges the gap between restaurants with excess food and charitable organizations in need. The platform features real-time inventory management, automated matching, and secure donation tracking to maximize food redistribution.',
    liveLink: 'https://replate11.netlify.app/',
    github: 'https://github.com/Rafiul901/RePlate',
    techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication', 'Stripe API'],
    challenges: [
      { title: 'Authentication & Authorization', description: 'Implemented secure JWT-based authentication with role-based access control for restaurants, charities, and administrators. Handled token refresh and route protection.' },
      { title: 'Database Design', description: 'Designed MongoDB schemas with relationships between users, donations, and organizations. Optimized queries for inventory updates and donation matching.' },
      { title: 'API Integration', description: 'Integrated third-party APIs including payment processing, image storage, and location services, handling rate limits and errors gracefully.' },
    ],
    improvements: ['Add a mobile application with push notifications for instant updates', 'Integrate food safety regulations and expiration date tracking', 'Develop an analytics dashboard for impact measurement and reporting'],
  },
];
