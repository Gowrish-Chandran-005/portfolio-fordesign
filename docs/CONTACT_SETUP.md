# Contact & WhatsApp Configuration Guide

All public contact links and WhatsApp inquiry helpers are centralized in [`src/config/contact.ts`](../src/config/contact.ts).

## Configured Channels
- **Email**: `gowrishananthi@gmail.com`
- **Instagram**: `@dark_passenger.103`
- **LinkedIn**: `/in/gowrish-chandran-s-16bb64328`
- **GitHub**: `Gowrish-Chandran-005`
- **WhatsApp**: Controlled by `VITE_WHATSAPP_NUMBER` (defaults to `919677114805` in international format without `+`, spaces, or brackets).

## How to Update or Disable WhatsApp
- **Update number**: Set `VITE_WHATSAPP_NUMBER="91XXXXXXXXXX"` in `.env.local` (local) or Vercel **Environment Variables** (production) and redeploy.
- **Hide WhatsApp CTAs**: Set `VITE_WHATSAPP_NUMBER=""` (empty string). When empty or invalid, `isWhatsAppConfigured()` returns `false` and WhatsApp buttons are hidden cleanly without broken links, keeping email and social links active.

## Dynamic Prefilled Messages
`buildWhatsAppUrl(projectType)` generates a `https://wa.me/...` link with a tailored message based on the selected service or inquiry project type (e.g., *"Hi Gowrish! I came across your design portfolio and would like to discuss a social media design project."*).
