import {
  Sparkles,
  PenTool,
  Code2,
  Wand2,
  TrendingUp,
  Compass,
  Gem,
  Zap,
  Handshake,
  BarChart3,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react';

// Note: lucide-react no longer ships brand/logo glyphs (Instagram, X/Twitter,
// LinkedIn, Dribbble) — those are resolved separately via BrandIcons.tsx.
export const icons = {
  Sparkles,
  PenTool,
  Code2,
  Wand2,
  TrendingUp,
  Compass,
  Gem,
  Zap,
  Handshake,
  BarChart3,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function getIcon(name: string): LucideIcon {
  return icons[name as IconName] ?? Sparkles;
}
