import type { NavLink, SocialLink } from './navigation';

export interface FooterData {
  tagline: string;
  linkGroups: {
    title: string;
    links: NavLink[];
  }[];
  social: SocialLink[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}
