export interface BookingData {
  date: string;
  timeSlot: string;
  timeZone: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  industry: string;
  monthlyInvoices: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface Testimonial {
  id: string;
  firstName: string;
  industry: string;
  cityState: string;
  rating: number;
  quote: string;
  result: string;
  verifiedTag?: string;
}
