import { pillars } from '../../data/pillars';
import PillarCard from '../../components/PillarCard';

export default function EcosystemPage() {
  return (
    <main style={{ padding: '120px 32px', maxWidth: 900, margin: '0 auto' }}>
      <h1>The Ecosystem</h1>
      {pillars.map((p) => (
        <PillarCard key={p.id} pillar={p} />
      ))}
    </main>
  );
}
