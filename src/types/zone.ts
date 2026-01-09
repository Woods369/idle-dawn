export interface Zone {
  id: string;
  name: string;
  description: string;
  level: number;
  baseDuration: number;
  isBoss: boolean;
  baseGold: number;
  baseExp: number;
  imagePath: string;
  minLevel: number;
  maxLevel: number;
}
