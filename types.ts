

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  phone: string;
  city: string;
  coverage: string[];
  // priceRange removed
  services: string[];
  deliveryTimeAvg: number; // hours
  // views removed
  // contacts removed
  // New fields
  deliveryCost: string; // e.g. "يبدأ من 5000 ل.س"
  vehicleTypes: string[]; // e.g. ["دراجة", "سيارة", "شاحنة"]
  workingHours: string; // Human readable string
  holidays: string;
  structuredHours?: {
    start: number; // 24h format (0-23)
    end: number;   // 24h format (0-23)
    days: number[]; // 0=Sun, 1=Mon... 6=Sat
  } | '24/7';
  socialLinks: {
    facebook?: string;
    instagram?: string;
    website?: string;
  };
}