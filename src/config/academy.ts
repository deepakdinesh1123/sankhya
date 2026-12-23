export const ACADEMY_CONFIG = {
  name: 'Sankhya',
  fullName: 'Sankhya Academy',
  tagline: 'Abacus & Vedic Mathematics',
  /**
   * Replace with your official WhatsApp business number in international format
   * without '+' or spaces (e.g. '919876543210' for +91 98765 43210).
   */
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210',
  scheduleDays: 'Saturdays & Sundays',
  studentCount: '300+',
  abacusLevels: 8,
  abacusAgeRange: '5–10 years',
  vedicLevels: 6,
  vedicAgeRange: '12+ years & Competitive Exams',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = ACADEMY_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
