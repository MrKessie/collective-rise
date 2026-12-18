export type Pillar = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  lede: string;
};

export const pillars: Pillar[] = [
  { id: 'platform', number: '01', eyebrow: 'Conferences, Summits & Small Groups', title: 'The Platform', lede: 'The central hub for every major convening.' },
  { id: 'pulse-run', number: '02', eyebrow: 'Health Initiatives & Community Movement', title: 'Pulse Run', lede: 'Keeping the community active, resilient, and connected.' },
  { id: 'podcast', number: '03', eyebrow: 'Interviews & Insights from Industry Leaders', title: 'CR-Podcast', lede: 'The official media arm of Collective Rise.' },
  { id: 'training', number: '04', eyebrow: 'The Training Forum', title: 'CR-Training & Skills', lede: '100% free, practical training and career pathways.' },
  { id: 'compliance', number: '05', eyebrow: 'Documentation & Legal Directives', title: 'Regulatory Navigation & Compliance Hub', lede: 'Demystifying bureaucracy for individuals and founders.' },
  { id: 'mentorship', number: '06', eyebrow: 'Guidance, Counseling & Practical Encouragement', title: 'Mentorship & Community Care', lede: 'No one builds in isolation.' },
  { id: 'foundation', number: '07', eyebrow: 'Community Support & Educational Equity', title: 'The Foundation', lede: 'The philanthropic engine of Collective Rise.' },
  { id: 'careers', number: '08', eyebrow: 'Connecting Talent with the Right Doors', title: 'Career & Opportunity Board', lede: 'Bridging professionals with employers and grants.' },
  { id: 'founders', number: '09', eyebrow: 'Spotlighting & Scaling Individual Enterprise', title: "The Founders' Showcase", lede: 'An accelerator and stage for member-owned businesses.' },
  { id: 'youth', number: '10', eyebrow: 'AI, Culture & Educational Directives', title: 'Next-Gen Youth & Kids Initiative', lede: 'Tech literacy meets cultural identity.' },
  { id: 'evolution', number: '11', eyebrow: 'Transiting Into an Established Organization', title: 'Organisational Evolution', lede: 'From grassroots movement to incorporated entity.' },
];
