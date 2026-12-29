export type KarachiArea =
  | "Clifton"
  | "DHA"
  | "DHA (Phases 1–8)"
  | "Saddar"
  | "Bath Island"
  | "Civil Lines"
  | "Garden"
  | "Gulshan-e-Iqbal"
  | "Gulistan-e-Jauhar"
  | "PECHS"
  | "Bahadurabad"
  | "KDA Scheme 1"
  | "Tariq Road"
  | "Askari 4"
  | "North Nazimabad"
  | "Nazimabad"
  | "Federal B Area"
  | "North Karachi"
  | "Buffer Zone"
  | "Liaquatabad"
  | "SITE"
  | "Orangi Town"
  | "Baldia Town"
  | "Mauripur"
  | "Keamari"
  | "Malir Cantt"
  | "Model Colony"
  | "Shah Faisal Colony"
  | "Korangi"
  | "Landhi";

export type ServiceGroup =
  | "Repairs"
  | "Cleaning"
  | "Installation"
  | "Maintenance"
  | "Moving & Care";

export type ServiceSlug =
  | "ac-repair"
  | "electrician"
  | "plumber"
  | "cleaning"
  | "appliance-repair"
  | "painter"
  | "carpenter"
  | "handyman"
  | "solar-ups"
  | "pest-control"
  | "cctv-security"
  | "car-wash"
  | "water-tank-boring"
  | "ro-water-filter"
  | "curtains-blinds"
  | "aluminium-glass"
  | "geyser-gas"
  | "generator-repair"
  | "bike-car-mechanic"
  | "sofa-carpet-wash"
  | "false-ceiling-gypsum"
  | "tile-marble-grouting"
  | "welding-grills"
  | "wifi-networking"
  | "waterproofing-heatproofing"
  | "gardening-lawn"
  | "masonry-plaster"
  | "packers-movers"
  | "home-salon-women"
  | "mens-grooming"
  | "home-nursing-physio"
  | "home-tutor";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in-progress"
  | "completed"
  | "cancelled";

export interface ServiceCategory {
  id: string;
  name: string;
  slug: ServiceSlug;
  group: ServiceGroup;
  description: string;
  icon: string;
  startingPrice: number;
  providerCount: number;
  popular?: boolean;
}

export interface Review {
  id: string;
  providerId: string;
  authorName: string;
  area: KarachiArea;
  rating: number;
  comment: string;
  serviceName: string;
  createdAt: string;
}

export interface ServicePricingItem {
  id: string;
  title: string;
  description: string;
  price: number;
  unit: string;
}

export interface Provider {
  id: string;
  name: string;
  businessName: string;
  categorySlug: ServiceSlug;
  categoryName: string;
  area: KarachiArea;
  areasCovered: KarachiArea[];
  rating: number;
  reviewCount: number;
  completedJobs: number;
  hourlyRate: number;
  visitFee: number;
  responseTime: string;
  verified: boolean;
  availableToday: boolean;
  bio: string;
  skills: string[];
  pricing: ServicePricingItem[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  businessName: string;
  categoryName: string;
  serviceTitle: string;
  area: KarachiArea;
  address: string;
  scheduledDate: string;
  scheduledSlot: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  estimatedTotal: number;
  status: BookingStatus;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  area: KarachiArea;
  address?: string;
}

export type AppMode = "customer" | "pro";

export type ProJobStatus =
  | "pending"
  | "accepted"
  | "on-the-way"
  | "arrived"
  | "completed"
  | "declined";

export interface ProJobRequest {
  id: string;
  serviceTitle: string;
  categoryName: string;
  area: KarachiArea;
  address: string;
  customerName: string;
  customerPhone: string;
  customerNote: string;
  farePKR: number;
  distanceKm: number;
  etaMins: number;
  scheduledSlot: string;
  requestedAgo: string;
  status: ProJobStatus;
}

export interface ProPartnerProfile {
  name: string;
  businessName: string;
  categoryName: string;
  area: KarachiArea;
  rating: number;
  reviewCount: number;
  verified: boolean;
  baseTodayEarnings: number;
  baseCompletedJobs: number;
  acceptanceRate: number;
}

