import RoboHero from '@/components/RoboHero';
import RoboFeatures from '@/components/RoboFeatures';
import RoboFooter from '@/components/RoboFooter';

/**
 * Robots Landing Page
 * Design: Minimalismo Futurista Misterioso
 * Comunicação: Mistério + Curiosidade + Persuasão
 */

export default function Robots() {
  return (
    <div className="min-h-screen flex flex-col bg-black">
      <main className="flex-1">
        <RoboHero />
        <RoboFeatures />
      </main>
      <RoboFooter />
    </div>
  );
}
