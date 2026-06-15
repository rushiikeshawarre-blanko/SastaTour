
export enum VehicleCategory {
  HATCHBACK = 'Hatchback',
  SUV = 'SUV',
  TEMPO_TRAVELLER = 'Tempo Traveller',
  BUS = 'Bus'
}

export enum SeaterOption {
  HB_4 = '4 Seater',
  SUV_6 = '6 Seater',
  SUV_7 = '7 Seater',
  SUV_10 = '10 Seater SUV',
  WINGER_13 = '13 Seater Winger',
  WINGER_15 = '15 Seater Winger',
  TT_17 = '17 Seater Traveller',
  URBANA_17 = '17 Seater Urbana',
  URBANA_20 = '20 Seater Urbana',
  TT_26 = '26 Seater Traveller',
  BUS_35 = '35 Seater Bus',
  BUS_45 = '45 Seater Bus',
  BUS_50 = '50 Seater Bus',
  BUS_60 = '60 Seater Bus'
}

export enum TripType {
  DROPOFF = 'Dropoff',
  ROUNDTRIP = 'Roundtrip',
  PACKAGE = 'Full Package'
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface KYCData {
  aadharNumber: string;
  voterId?: string;
  address: string;
  photoUrl?: string;
  isVerified: boolean;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  status: 'completed' | 'pending';
}

export interface Driver {
  id: string;
  name: string;
  photo: string;
  aadharNumber: string;
  voterId: string;
  phone: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
}

export interface Transporter {
  id: string;
  companyName: string;
  rating: number;
  totalRides: number;
  carsRegistered: number;
  gstNumber: string;
  verified: boolean;
}

export interface TransporterStats {
  totalEarnings: number;
  totalCommissionPaid: number;
  kmsDriven: number;
  vehiclePerformance: { model: string; bookings: number; revenue: number }[];
  topDestinations: { name: string; count: number }[];
}

export interface User {
  id: string;
  role: 'customer' | 'transporter';
  name: string;
  phone: string;
  email?: string;
  kyc?: KYCData;
  emergencyContacts?: EmergencyContact[];
  ridesCompleted: number;
  transactions: Transaction[];
  rewards: number;
  companyName?: string;
  gstNumber?: string;
}

export interface BookingRequest {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  returnDate?: string;
  returnTime?: string;
  category: VehicleCategory;
  seaters: SeaterOption;
  tripType: TripType;
  packageType?: 'Local 8/80' | 'Local 12/120' | 'Outstation Multi-Day' | 'Custom Tour';
  itinerary?: string;
  status: 'pending' | 'quoted' | 'confirmed' | 'active' | 'completed';
  selectedQuoteId?: string;
  otp?: string;
  currentLocation?: { lat: number; lng: number };
  driver?: Driver;
}
