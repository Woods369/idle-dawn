import type { Building } from '@/types/building';

interface BuildingCardProps {
  building: Building;
  canAfford: boolean;
  onUpgrade: () => void;
}

export function BuildingCard({ building, canAfford, onUpgrade }: BuildingCardProps) {
  const isMaxLevel = building.level >= building.maxLevel;
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-start mb-1">
        <div>
          <h3 className="text-lg">{building.name} (Level {building.level}/{building.maxLevel})</h3>
          <p className="text-sm text-secondary">{building.description}</p>
        </div>
      </div>
      
      {/* <div className="text-sm mb-2">
        Produces: {building.productionRate} {building.resourceType}/hour
      </div> */}
      
      {!isMaxLevel && (
        <button
          onClick={onUpgrade}
          disabled={!canAfford}
          className={`text-sm ${canAfford ? 'text-accent hover:text-accent-hover' : 'text-muted'}`}
        >
          {/* Upgrade for {building.upgradeCost} gp */}
          Updgrade
        </button>
      )}
      
      {isMaxLevel && (
        <div className="text-sm text-success">Max Level</div>
      )}
    </div>
  );
}
