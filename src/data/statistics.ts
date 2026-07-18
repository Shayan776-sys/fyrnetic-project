import type { StatItem, ValueItem } from '@/types/process';

export const statistics: StatItem[] = [
  { id: 'projects', value: 180, suffix: '+', label: 'Projects delivered' },
  { id: 'clients', value: 89, suffix: '%', label: 'Client retention' },
  { id: 'years', value: 11, suffix: '', label: 'Years in operation' },
  { id: 'awards', value: 34, suffix: '+', label: 'Industry awards' },
];

export const values: ValueItem[] = [
  {
    id: 'craft',
    title: 'Obsessive Craft',
    description: 'Every detail is deliberate, from easing curves to letter spacing.',
    icon: 'Gem',
  },
  {
    id: 'velocity',
    title: 'Built for Speed',
    description: 'Premium doesn’t mean slow. We move fast without cutting corners.',
    icon: 'Zap',
  },
  {
    id: 'partnership',
    title: 'True Partnership',
    description: 'We embed with your team, not around it, from kickoff to launch.',
    icon: 'Handshake',
  },
  {
    id: 'results',
    title: 'Measured Results',
    description: 'Beautiful work that is also accountable to the metrics that matter.',
    icon: 'BarChart3',
  },
];
