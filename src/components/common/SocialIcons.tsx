import type { SVGProps } from 'react';
import type { SocialLink } from '@/types/navigation';
import { InstagramIcon, XSocialIcon, LinkedinIcon, DribbbleIcon } from './BrandIcons';
import { cn } from '@/utils/cn';

const BRAND_ICONS: Record<string, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  Instagram: InstagramIcon,
  Twitter: XSocialIcon,
  Linkedin: LinkedinIcon,
  Dribbble: DribbbleIcon,
};

interface SocialIconsProps {
  links: SocialLink[];
  className?: string;
}

export function SocialIcons({ links, className }: SocialIconsProps) {
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {links.map((link) => {
        const Icon = BRAND_ICONS[link.icon] ?? XSocialIcon;
        return (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              data-cursor="link"
              className="border-border text-muted hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300"
            >
              <Icon width={16} height={16} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
