export interface MenuItem {
  id?: number;
  name: string;
  description: string;
  price: number;
  category: 'PIZZA' | 'PASTA' | 'SALAD' | 'DESSERT' | 'DRINK' | 'APPETIZER';
  imageUrl?: string;
  available: boolean;
}
