export type User = {
  name: string;
  email: string;
  password: string;
};

export type Session = {
  name: string;
  email: string;
  expiresAt: number;
};

export type Product = {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  rating: number;
  badge?: string;
  color: string;

  title: string;
  description: string;
  category: string;
  brand: string;

  discountPercentage: number;
  stock: number;

  thumbnail: string;
  images: string[];

  sku: string;
  tags: string[];

  availabilityStatus: string;
  shippingInformation: string;
  returnPolicy: string;
  warrantyInformation: string;
  minimumOrderQuantity: number;

  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };

  meta?: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };

  reviews?: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
  }[];
};

export type CartProduct = Product & {
  quantity: number;
};
