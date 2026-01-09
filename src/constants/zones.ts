import deweyForestImg from '@/assets/zones/dewy-forest.jpg';
import darkWoodsImg from '@/assets/zones/dark-woods.jpg';

import type { Zone } from '@/types/zone';

export const ZONES: Zone[] = [
  {
    id: 'dewy-forest',
    name: 'Dewy Forest',
    description: 'A misty forest where wolf packs hunt.',
    level: 1,
    baseDuration: 4000,
    isBoss: false,
    baseGold: 10,
    baseExp: 15,
    imagePath: deweyForestImg,
    minLevel: 1,
    maxLevel: 3,
  },
  {
    id: 'dark-woods',
    name: 'Dark Woods',
    description: 'Dense woods where massive bears roam.',
    level: 2,
    baseDuration: 5500, // 5 seconds
    isBoss: false,
    baseGold: 15,
    baseExp: 25,
    imagePath: darkWoodsImg,
    minLevel: 1,
    maxLevel: 3
  },
  {
    id: 'wolf-den',
    name: 'Wolf Den',
    description: 'The alpha wolf\'s lair deep in the forest.',
    level: 3,
    baseDuration: 6000, // 6 seconds
    isBoss: false,
    baseGold: 20,
    baseExp: 35,
    imagePath: deweyForestImg,
    minLevel: 3,
    maxLevel: 5,
  },
  {
    id: 'forest-guardian',
    name: 'Forest Guardian',
    description: 'Face the ancient guardian of the woods!',
    level: 4,
    baseDuration: 15000, // 15 seconds (BOSS)
    isBoss: true,
    baseGold: 50,
    baseExp: 100,
    imagePath: deweyForestImg,
    minLevel: 4,
    maxLevel: 6
  },
  {
    id: 'scorched-desert',
    name: 'Scorched Desert',
    description: 'Endless dunes with venomous scorpions.',
    level: 5,
    baseDuration: 7000,
    isBoss: false,
    baseGold: 30,
    baseExp: 50,
      imagePath: deweyForestImg,
    minLevel: 5,
    maxLevel: 7
  },
  {
    id: 'sandworm-nest',
    name: 'Sandworm Nest',
    description: 'Underground lair of massive sandworms.',
    level: 6,
    baseDuration: 8000,
    isBoss: false,
    baseGold: 40,
    baseExp: 65,
    imagePath: deweyForestImg,
    minLevel: 6,
    maxLevel: 8
  },
  {
    id: 'oasis-ruins',
    name: 'Oasis Ruins',
    description: 'Ancient ruins guarded by desert spirits.',
    level: 7,
    baseDuration: 9000,
    isBoss: false,
    baseGold: 50,
    baseExp: 80,
    imagePath: deweyForestImg,
    minLevel: 7,
    maxLevel: 9
  },
  {
    id: 'desert-tyrant',
    name: 'Desert Tyrant',
    description: 'Confront the colossal sand dragon!',
    level: 8,
    baseDuration: 18000, // 18 seconds (BOSS)
    isBoss: true,
    baseGold: 100,
    baseExp: 200,
    imagePath: deweyForestImg,
    minLevel: 8,
    maxLevel: 10
  },
];
