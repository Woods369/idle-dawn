import type { Zone } from '@/types/zone';
import { Button } from '@components/ui/Button';

interface ZoneLinkProps {
  zone: Zone;
  onStart: (zone: Zone) => void;
  disabled?: boolean;
}

export function ZoneLink({ zone, onStart, disabled = false }: ZoneLinkProps) {
  return (
    <div className="my-2">
      <Button onClick={() => onStart(zone)} disabled={disabled}>
        {zone.name} (Level {zone.minLevel}-{zone.maxLevel})
      </Button>
      <div className="ml-4 text-sm opacity-75">{zone.description}</div>
    </div>
  );
}
