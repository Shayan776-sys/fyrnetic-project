export interface ProjectShowcaseItem {
  id: string;
  title: string;
  description: string;
  video: string;
}

export const projectShowcaseItems: ProjectShowcaseItem[] = [
  {
    id: 'visabits',
    title: 'Visabits',
    description: 'A visa and immigration platform rebuilt around clarity, speed, and trust.',
    video: '/videos/visabits-2.mp4',
  },
  {
    id: 'account',
    title: 'Account',
    description: 'A unified account experience designed for everyday financial control.',
    video: '/videos/account.mp4',
  },
  {
    id: 'altx',
    title: 'AltX',
    description: 'A trading platform interface built for real-time decisions under pressure.',
    video: '/videos/Altx.mp4',
  },
  {
    id: 'pennytok',
    title: 'Pennytok',
    description: 'Short-form video and social commerce, merged into one seamless feed.',
    video: '/videos/pennytok.mp4',
  },
];
