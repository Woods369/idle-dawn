import type { Character } from '@/types/character';

interface StatDisplayProps {
  label: string;
  value: number;
  bonus?: number;
}

export function StatDisplay({ label, value, bonus = 0 }: StatDisplayProps) {
  const total = value + bonus
  return (
    <div className='font-cinzel'>
      {label} 
        <div className="block">
          {total} {bonus > 0 && <span className="text-green-400 text-xs"> (+{bonus})</span>}
        </div>
    </div>
  );
}

interface StatsListProps {
  stats: Character['stats'];
  equipmentBonus?: Character['stats'];
}

export function StatsList({ stats, equipmentBonus }: StatsListProps) {
  return (
    <div className='flex justify-between text-center w-full'>
      <StatDisplay label="STR" value={stats.str} bonus={equipmentBonus?.str || 0} />
      <StatDisplay label="DEX" value={stats.dex} bonus={equipmentBonus?.dex || 0} />
      <StatDisplay label="CON" value={stats.con} bonus={equipmentBonus?.con || 0} />
      <StatDisplay label="INT" value={stats.int} bonus={equipmentBonus?.int || 0} />
      <StatDisplay label="WIS" value={stats.wis} bonus={equipmentBonus?.wis || 0} />
      <StatDisplay label="CHA" value={stats.cha} bonus={equipmentBonus?.cha || 0} />
    </div>
  );
}
