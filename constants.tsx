
import { VehicleCategory, SeaterOption, Transporter } from './types';

export const APP_NAME = "SastaTour";
export const SUPPORT_PHONE = "7980803982";
export const LOCATION_FOCUS = "India";
export const TAGLINE = "India's Leading and Growing Travel Network";
export const SLOGAN = "Ab travel kro sasta";

export const PACKAGE_OPTIONS = [
  'Local 8/80',
  'Local 12/120',
  'Outstation Multi-Day',
  'Custom Tour'
];

/**
 * Original 3D Isometric Transport Widgets
 * Restored based on user preference for the initial visual style
 */
export const VEHICLE_GRAPHICS = {
  [VehicleCategory.HATCHBACK]: "https://cdn-icons-png.flaticon.com/512/744/744465.png", 
  [VehicleCategory.SUV]: "https://cdn-icons-png.flaticon.com/512/3202/3202926.png", 
  [VehicleCategory.TEMPO_TRAVELLER]: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", 
  [VehicleCategory.BUS]: "https://cdn-icons-png.flaticon.com/512/3429/3429281.png", 
};

export const VEHICLE_OPTIONS = [
  { 
    category: VehicleCategory.HATCHBACK, 
    label: "4 Seater Hatchback",
    seaters: [SeaterOption.HB_4],
    icon: "🚗",
    image: VEHICLE_GRAPHICS[VehicleCategory.HATCHBACK]
  },
  { 
    category: VehicleCategory.SUV, 
    label: "SUV (Innova / Cruiser)",
    seaters: [SeaterOption.SUV_6, SeaterOption.SUV_7, SeaterOption.SUV_10],
    icon: "🚙",
    image: VEHICLE_GRAPHICS[VehicleCategory.SUV]
  },
  { 
    category: VehicleCategory.TEMPO_TRAVELLER, 
    label: "Tempo Traveller (Force)",
    seaters: [
      SeaterOption.WINGER_13,
      SeaterOption.WINGER_15,
      SeaterOption.TT_17,
      SeaterOption.URBANA_17,
      SeaterOption.URBANA_20,
      SeaterOption.TT_26
    ],
    icon: "🚐",
    image: VEHICLE_GRAPHICS[VehicleCategory.TEMPO_TRAVELLER]
  },
  { 
    category: VehicleCategory.BUS, 
    label: "Luxury Bus (Up to 60S)",
    seaters: [SeaterOption.BUS_35, SeaterOption.BUS_45, SeaterOption.BUS_50, SeaterOption.BUS_60],
    icon: "🚌",
    image: VEHICLE_GRAPHICS[VehicleCategory.BUS]
  }
];

export const MOCK_TRANSPORTERS: Transporter[] = [
  {
    id: 't1',
    companyName: 'Bharat Travels',
    rating: 4.8,
    totalRides: 1250,
    carsRegistered: 15,
    gstNumber: '19AAAAA0000A1Z5',
    verified: true
  },
  {
    id: 't2',
    companyName: 'Bengal Roadways',
    rating: 4.7,
    totalRides: 840,
    carsRegistered: 8,
    gstNumber: '19BBBBB0000B1Z5',
    verified: true
  }
];
