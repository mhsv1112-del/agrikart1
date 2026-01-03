export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type Crop = {
  id: string;
  name: string;
  farmerName: string;
  location: string;
  pincode: string;
  pricePerKg: number;
  availableQuantityKg: number;
  image: ImagePlaceholder;
};

export type OrderStatus = 'Placed' | 'Confirmed' | 'Pickup' | 'Delivered';

export type OrderConfirmation = {
  volunteerName: string;
  actualWeightKg: number;
  photoDataUri: string;
  qualityIssues: string;
  timestamp: string;
};

export type Order = {
  id: string;
  cropId: string;
  distributorName: string;
  quantityKg: number;
  totalPrice: number;
  logisticsFee: number;
  status: OrderStatus;
  pincode: string;
  date: string;
  confirmation?: OrderConfirmation;
};
