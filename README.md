# Inferex Labs marketing site

Single-page marketing site for Inferex Labs, focused on automation systems for Branson businesses.

## Requirements

- Node.js 20.9+ (LTS)
- npm

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (optional in dev):
   ```bash
   RESEND_API_KEY=your_resend_key
   CONTACT_TO_EMAIL=team@yourdomain.com
   SITE_URL=https://yourdomain.com
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
npm run start
```

## Notes

- In production, the contact form is disabled if required email environment variables are missing.
- In development, missing email variables return a helpful JSON error from the API route.
