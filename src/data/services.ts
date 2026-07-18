import type { Service } from '@/types/service';

export const services: Service[] = [
  {
    id: 'brand-strategy',
    index: '01',
    title: 'Brand Strategy',
    description:
      'We shape the story, positioning, and voice that make a brand impossible to ignore.',
    icon: 'Sparkles',
    image: '/images/services/brand-strategy.svg',
    features: ['Positioning', 'Naming & Identity', 'Voice & Messaging', 'Market Research'],
  },
  {
    id: 'digital-design',
    index: '02',
    title: 'Digital Design',
    description:
      'Interfaces engineered for clarity and delight, where every pixel earns its place.',
    icon: 'PenTool',
    image: '/images/services/digital-design.svg',
    features: ['Product Design', 'Design Systems', 'Prototyping', 'Art Direction'],
  },
  {
    id: 'web-development',
    index: '03',
    title: 'Web Development',
    description: 'Performant, animated, production-grade builds that feel as good as they look.',
    icon: 'Code2',
    image: '/images/services/web-development.svg',
    features: ['Next.js Builds', 'Motion Engineering', '3D & WebGL', 'Performance Audits'],
  },
  {
    id: 'motion-design',
    index: '04',
    title: 'Motion Design',
    description: 'Cinematic transitions and micro-interactions tuned frame by frame.',
    icon: 'Wand2',
    image: '/images/services/motion-design.svg',
    features: ['Scroll Storytelling', 'Micro-interactions', '3D Animation', 'Video'],
  },
  {
    id: 'growth-marketing',
    index: '05',
    title: 'Growth Marketing',
    description: 'Campaigns and funnels built on data, iterated until they compound.',
    icon: 'TrendingUp',
    image: '/images/services/growth-marketing.svg',
    features: ['Campaign Strategy', 'Analytics', 'CRO', 'Content Systems'],
  },
  {
    id: 'consulting',
    index: '06',
    title: 'Product Consulting',
    description: 'Embedded strategic partners for teams shipping ambitious products.',
    icon: 'Compass',
    image: '/images/services/consulting.svg',
    features: ['Roadmapping', 'UX Audits', 'Workshops', 'Team Enablement'],
  },
];
