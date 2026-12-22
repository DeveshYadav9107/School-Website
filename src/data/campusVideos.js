/**
 * RMS Group of Institutions - Centralized Campus Videos Data (Pure JavaScript)
 * Store local .mp4 files inside public/videos/
 */

export const CAMPUS_VIDEOS = [
  {
    id: 'vid-campus-tour-1',
    title: 'RMS Campus Highlights & Student Journey',
    campus: 'RMS World School — Sulkha, Rewari',
    category: 'Campus Tour',
    src: '/videos/campus-video-1.mp4',
    poster: '/images/rms-campus-stage.jpg',
    duration: '0:40',
    isPortrait: true,
    available: true,
    description:
      'Glimpses of campus assemblies, disciplined academic environment, and holistic growth at RMS Group of Institutions.',
  },
  {
    id: 'vid-activities-2',
    title: 'School + Coaching Culture & Campus Activities',
    campus: 'RMS Public School — Hari Nagar, Dharuhera',
    category: 'Activities',
    src: '/videos/campus-video-2.mp4',
    poster: '/images/rms-campus-collage.jpg',
    duration: '0:25',
    isPortrait: true,
    available: true,
    description:
      'Balanced CBSE learning, co-curricular engagement, and student confidence building across RMS branches.',
  },
  {
    id: 'vid-events-3',
    title: '2027 Talent Hunt & Scholarship Showcase Reel',
    campus: 'RMS Little Blossom & World School',
    category: 'Events',
    src: '/videos/campus-video-3.mp4',
    poster: '/images/talent-hunt-2027.jpg',
    duration: 'Upcoming',
    isPortrait: false,
    available: false,
    description:
      'Highlight reel for Talent Hunt Program (03 Jan 2027) & Admission-cum-Scholarship Test (10 Jan 2027) — full coverage arriving soon.',
  },
];
