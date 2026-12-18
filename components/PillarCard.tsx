import { Pillar } from '../data/pillars';

export default function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <div style={{ padding: '24px 0', borderBottom: '1px solid rgba(247,243,232,0.12)' }}>
      <span style={{ fontFamily: 'monospace', color: '#E8A93C' }}>{pillar.number}</span>
      <h3 style={{ margin: '8px 0 4px' }}>{pillar.title}</h3>
      <p style={{ opacity: 0.7, margin: 0 }}>{pillar.lede}</p>
    </div>
  );
}
