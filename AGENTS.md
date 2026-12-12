# Project rules
- Homepage sections live in src/routes/index.tsx with shared pieces in src/components/home/; keep sections independent so they can be refined one at a time.
- WhatsApp number lives only in src/lib/site.ts; all contact links and the enquiry form use whatsappLink() so it's changed in one place.
- Enquiry form delivers via a prefilled WhatsApp message (no backend yet).
- Scroll reveal uses the .reveal class in styles.css, which is disabled under prefers-reduced-motion.
