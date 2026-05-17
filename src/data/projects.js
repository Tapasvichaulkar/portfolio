// data/projects.js

import globaltrek from '../assets/g.png'
import stripeanimation from '../assets/s.png'
import restaurant from '../assets/image.png'

export const projects = [
  {
    id: 1,
    title: 'GlobalTrek 360 Virtual Experience',
    description:
      'A full-stack virtual travel platform with interactive UI, immersive experience, and smooth frontend animations.',
    image: globaltrek,
    emoji: '🌍',
    color: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
    accent: '#be185d',
    tags: ['Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    github: 'https://globaltrek-n7lg.vercel.app/',

  },

  {
    id: 2,
    title: 'Stripe Animation Website',
    description:
      'A modern animated landing page inspired by Stripe using smooth GSAP animations and responsive design.',
    image: stripeanimation,
    emoji: '✨',
    color: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    accent: '#7c3aed',
    tags: ['Next.js', 'GSAP', 'Tailwind CSS'],
    github: 'https://stripeanimation.vercel.app',
  },

  {
    id: 3,
    title: 'Restaurant Management System',
    description:
      'Desktop-based restaurant order and inventory management system developed using C# and JavaScript.',
    image: restaurant,
    emoji: '🍽️',
    color: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
    accent: '#d97706',
    tags: ['C#', 'JavaScript', 'Inventory'],
    github: 'https://github.com/Tapasvichaulkar',
  },
]