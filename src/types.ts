export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  priceRange?: string;
  duration?: string;
  details?: string;
}

export interface AppointmentData {
  petName: string;
  petType: 'dog' | 'cat' | 'bird' | 'exotic' | 'other';
  breed?: string;
  ownerName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
}

export interface StatItem {
  number: string;
  label: string;
  sublabel: string;
  icon: string;
}
