import type { Crop, Order } from './types';
import placeholderData from './placeholder-images.json';
import type { ImagePlaceholder } from './types';

const PlaceHolderImages: ImagePlaceholder[] = placeholderData.placeholderImages;

export const mockCrops: Crop[] = [
  {
    id: '1',
    name: 'Fresh Tomatoes',
    farmerName: 'Ramgopal Varma',
    location: 'Medchal, Telangana',
    pincode: '501401',
    pricePerKg: 30,
    availableQuantityKg: 150,
    image: PlaceHolderImages.find((p) => p.id === 'tomatoes')!,
  },
  {
    id: '2',
    name: 'Organic Potatoes',
    farmerName: 'Puri Jagannadh',
    location: 'Shamirpet, Telangana',
    pincode: '500078',
    pricePerKg: 25,
    availableQuantityKg: 300,
    image: PlaceHolderImages.find((p) => p.id === 'potatoes')!,
  },
  {
    id: '3',
    name: 'Red Onions',
    farmerName: 'Sukumar Bandreddi',
    location: 'Ghatkesar, Telangana',
    pincode: '501301',
    pricePerKg: 40,
    availableQuantityKg: 200,
    image: PlaceHolderImages.find((p) => p.id === 'onions')!,
  },
  {
    id: '4',
    name: 'Green Chillies',
    farmerName: 'Anudeep KV',
    location: 'Keesara, Telangana',
    pincode: '501301',
    pricePerKg: 60,
    availableQuantityKg: 50,
    image: PlaceHolderImages.find((p) => p.id === 'chillies')!,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    cropId: '1',
    distributorName: 'Swiggy Instamart',
    quantityKg: 50,
    totalPrice: 1650, // 50 * 30 + 150 logistics
    logisticsFee: 150,
    status: 'Placed',
    pincode: '500081',
    date: '2024-07-28',
  },
  {
    id: 'ORD-002',
    cropId: '2',
    distributorName: 'Zepto',
    quantityKg: 100,
    totalPrice: 2750, // 100 * 25 + 250 logistics
    logisticsFee: 250,
    status: 'Confirmed',
    pincode: '500032',
    date: '2024-07-27',
    confirmation: {
      actualWeightKg: 102,
      photoDataUri: PlaceHolderImages.find((p) => p.id === 'potatoes')!.imageUrl,
      qualityIssues: 'A few potatoes have sprouts.',
      volunteerName: 'S.S. Rajamouli',
      timestamp: '2024-07-27T14:00:00Z',
    },
  },
  {
    id: 'ORD-003',
    cropId: '3',
    distributorName: 'Blinkit',
    quantityKg: 75,
    totalPrice: 3180, // 75 * 40 + 180 logistics
    logisticsFee: 180,
    status: 'Pickup',
    pincode: '500019',
    date: '2024-07-26',
  },
  {
    id: 'ORD-004',
    cropId: '4',
    distributorName: 'BigBasket',
    quantityKg: 20,
    totalPrice: 1300, // 20 * 60 + 100 logistics
    logisticsFee: 100,
    status: 'Delivered',
    pincode: '500084',
    date: '2024-07-25',
  },
];

export function getCropById(id: string): Crop | undefined {
  return mockCrops.find((crop) => crop.id === id);
}

export function getOrderById(id: string): Order | undefined {
  return mockOrders.find((order) => order.id === id);
}
