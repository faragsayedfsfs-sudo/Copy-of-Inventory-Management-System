
export interface InventoryItem {
  id: string;
  name: string;
  imageUrl: string;
  locations: Record<string, number>;
}
