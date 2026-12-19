export interface Testimonial {
  quote: string;
  name: string;
  detail?: string;
}

/**
 * Add real athlete quotes here and a testimonials section appears on the home page.
 * Example: { quote: '…', name: 'First name L.', detail: 'First Ironman 70.3 finish' }
 */
export const testimonials: Testimonial[] = [];
