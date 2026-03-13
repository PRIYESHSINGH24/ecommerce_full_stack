export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  price: number;
  rating: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
