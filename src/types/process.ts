export interface ProcessStep {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}
