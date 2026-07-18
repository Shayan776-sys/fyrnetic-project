import type { FooterData } from '@/types/footer';

export const footerData: FooterData = {
  tagline: 'A studio for brands who refuse to blend in.',
  linkGroups: [
    {
      title: 'Studio',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Brand Strategy', href: '/services#brand-strategy' },
        { label: 'Digital Design', href: '/services#digital-design' },
        { label: 'Web Development', href: '/services#web-development' },
      ],
    },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com', icon: 'Instagram' },
    { label: 'X', href: 'https://x.com', icon: 'Twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'Linkedin' },
    { label: 'Dribbble', href: 'https://dribbble.com', icon: 'Dribbble' },
  ],
  contact: {
    email: 'hello@fyrnetic.studio',
    phone: '+1 (555) 010-3948',
    address: '148 Lafayette St, New York, NY',
  },
};
