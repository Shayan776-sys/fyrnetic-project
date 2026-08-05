import type { ProcessStep } from '@/types/process';

export const processSteps: ProcessStep[] = [
  // {
  //   id: 'discover',
  //   index: '01',
  //   title: 'Discover',
  //   description:
  //     'We dig into the business, the audience, and the competitive landscape before a single pixel is placed.',
  // },
  {
    id: 'define',
    index: '01',
    title: 'Define',
    description:
      'Strategy, positioning, and scope get locked into a shared brief the whole team builds against.',
  },
  {
    id: 'design',
    index: '02',
    title: 'Design',
    description: 'Concepts move fast, get sharper each round, and land on a system built to scale.',
  },
  {
    id: 'build',
    index: '03',
    title: 'Build',
    description:
      'Engineering and motion design work in lockstep so nothing ships that feels unfinished.',
  },
  {
    id: 'launch',
    index: '04',
    title: 'Deliver',
    description:
      'We ship, measure, and stay close for the first weeks to tune what the data tells us.',
  },
];
