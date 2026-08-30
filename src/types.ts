export type CarCategory = 'All' | 'SUV' | 'Sedan' | 'Luxury' | 'Sports' | 'Electric';

export interface CarSpecification {
  transmission: 'Automatic' | 'Manual';
  airConditioning: boolean;
  doors: number;
  seats: number;
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  luggageCapacity: number; // e.g. 3 large bags
  fuelEconomy: string; // e.g. "32 MPG" or "380 mi range"
  engine?: string; // e.g. "3.0L Twin-Turbo"
  horsepower?: number; // e.g. 382 hp
  acceleration?: string; // e.g. "0-60 in 4.1s"
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: 'SUV' | 'Sedan' | 'Luxury' | 'Sports' | 'Electric';
  dailyRate: number;
  originalRate?: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  available: boolean;
  tag?: string; // e.g. "Most Popular", "Best Value", "Eco-Friendly", "Premium"
  images: string[];
  specs: CarSpecification;
  features: string[];
  description: string;
  includedPerks: string[];
}

export interface BookingAddon {
  id: string;
  name: string;
  description: string;
  pricePerDay: number;
  priceType: 'per_day' | 'flat';
  icon: string;
}

export interface BookingCustomer {
  fullName: string;
  email: string;
  phone: string;
  licenseNumber: string;
  specialRequests?: string;
  flightNumber?: string;
}

export interface BookingDetails {
  id: string;
  carId: string;
  car: Car;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  totalDays: number;
  basePrice: number;
  selectedAddons: BookingAddon[];
  addonsCost: number;
  taxAmount: number;
  totalPrice: number;
  customer: BookingCustomer;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface SearchFilterState {
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate: string;
  pickupTime: string;
  dropoffTime: string;
  category: CarCategory;
  transmission?: 'All' | 'Automatic' | 'Manual';
  maxPrice?: number;
  searchQuery?: string;
}
