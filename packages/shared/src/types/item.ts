export enum ItemType {
  FOOD = 'FOOD',
  TOY = 'TOY',
  FURNITURE = 'FURNITURE',
  SPECIAL = 'SPECIAL',
}

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  price: number;
  description: string;
  effects?: Partial<{
    hunger: number;
    happiness: number;
    cleanliness: number;
    health: number;
    fatigue: number;
  }>;
}

export interface InventoryItem {
  itemId: string;
  quantity: number;
}
