export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: string;
  categoryAr: string;
  ingredients?: string[];
  rating?: number;
  reviews?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
  paymentMethod: 'cod' | 'vodafone';
  status: 'pending' | 'confirmed' | 'completed';
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  image: string;
  description: string;
  descriptionAr: string;
}
