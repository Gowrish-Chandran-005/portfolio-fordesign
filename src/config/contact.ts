const RAW_WHATSAPP =
  import.meta.env.VITE_WHATSAPP_NUMBER !== undefined
    ? String(import.meta.env.VITE_WHATSAPP_NUMBER)
    : '919677114805';

function normalizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  // Normalize 10-digit Indian mobile number to international format without '+'
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export const CONTACT_CONFIG = {
  email: 'gowrishananthi@gmail.com',
  instagramHandle: '@dark_passenger.103',
  instagramUrl: 'https://www.instagram.com/dark_passenger.103/',
  linkedinHandle: '/in/gowrish-chandran-s-16bb64328',
  linkedinUrl: 'https://www.linkedin.com/in/gowrish-chandran-s-16bb64328/',
  githubHandle: 'Gowrish-Chandran-005',
  githubUrl: 'https://github.com/Gowrish-Chandran-005',
  portfolioUrl: 'https://portfolio-fordesign.vercel.app/',
  whatsappNumber: normalizeWhatsappDigits(RAW_WHATSAPP),
} as const;

export function isWhatsAppConfigured(): boolean {
  return CONTACT_CONFIG.whatsappNumber.length >= 10;
}

export function buildWhatsAppUrl(projectType?: string): string | null {
  if (!isWhatsAppConfigured()) return null;

  const topicMap: Record<string, string> = {
    'Social Media Design': 'a social media design project',
    'Poster / Event Design': 'a poster or event design project',
    'Brand Visuals': 'a brand visuals project',
    'Video Editing / Motion Graphics': 'a video editing and motion graphics project',
    'Internship Opportunity': 'a design internship opportunity',
    Other: 'a creative design project',
  };

  const topic = projectType && topicMap[projectType]
    ? topicMap[projectType]
    : 'a design project or collaboration';

  const message = `Hi Gowrish! I came across your design portfolio and would like to discuss ${topic}.`;
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
