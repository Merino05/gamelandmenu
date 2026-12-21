export type ConsoleId = 'ps5' | 'ps4' | 'xbox-series' | 'switch';

export type StorageLocationType = 'console' | 'external-hdd';

export type GameCategory =
  | 'all'
  | 'action'
  | 'open-world'
  | 'sports'
  | 'racing'
  | 'rpg';

export type GradientTheme = 'orange' | 'gray' | 'purple' | 'green';

export interface CustomerSession {
  username: string;
  phone: string;
  loggedInAt: string;
}

export interface ConsoleModel {
  id: ConsoleId;
  name: string;
  englishName: string;
  generation: string;
  description: string;
  imageUrl: string;
  maxOutput: string;
  storageLabel: string;
  defaultCapacityGb: number;
  capacityOptionsGb: number[];
  baseServiceFee: number;
  badgeColor: string;
  accentGradient: string;
  popularNote: string;
}

export interface StorageOption {
  id: StorageLocationType;
  title: string;
  subtitle: string;
  description: string;
  estimatedSpeedLabel: string;
  deliveryNote: string;
  extraFee: number;
  recommendedCapacitiesGb: number[];
}

export interface GameScreenshot {
  url: string;
  caption: string;
}

export interface GameItem {
  id: string;
  slug: string;
  title: string;
  persianTitle: string;
  studio: string;
  releaseYear: number;
  category: Exclude<GameCategory, 'all'>;
  categoryLabel: string;
  rating: number;
  metacritic: number;
  sizeGb: number;
  priceToman: number;
  players: string;
  shortDescription: string;
  fullDescription: string;
  consoles: ConsoleId[];
  gradient: GradientTheme;
  badgeColor: string;
  coverImage: string;
  screenshots: GameScreenshot[];
  highlights: string[];
  isFeatured?: boolean;
}

export interface OrderSubmissionPayload {
  customer: CustomerSession;
  consoleId: ConsoleId;
  consoleName: string;
  storageType: StorageLocationType;
  storageLabel: string;
  availableCapacityGb: number;
  games: Array<{
    id: string;
    title: string;
    sizeGb: number;
    priceToman: number;
  }>;
  totalSizeGb: number;
  totalPriceToman: number;
  customerNote: string;
}

export interface OrderConfirmation {
  orderCode: string;
  queueNumber: number;
  status: 'pending_cashier' | 'queued' | 'installing' | 'ready';
  createdAt: string;
  estimatedMinutes: number;
  payload: OrderSubmissionPayload;
}
