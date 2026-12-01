# Between Biology & Beyond

A premium, minimalist personal portfolio built around the intersection of biology, gaming, and technology.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Self-hosted Space Grotesk, Inter, and JetBrains Mono

No 3D runtime is used. The DNA centerpiece is a custom SVG built to keep the site fast and responsive.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Customize your details

### 1. Name, biography, location, and portrait

Edit `src/data/profile.ts`.

- Replace `name`, `initials`, `role`, `location`, and `bio`.
- Update `email` with your real contact address.
- To add your portrait:
  1. Add an image at `public/images/profile.webp` (recommended: 4:5 portrait, WebP or AVIF, under 500 KB).
  2. Set `portrait.src` to `"/images/profile.webp"`.
  3. Update `portrait.alt` and, if needed, `portrait.position` (for example `"center 20%"`).

Until a portrait is supplied, the About section shows a designed placeholder frame.

### 2. Instagram and social links

Edit `src/data/socials.ts`. Instagram is configured in one place:

```ts
export const instagram = {
  handle: "[YOUR_INSTAGRAM_ID]",
  url: "https://instagram.com/YOUR_INSTAGRAM_ID",
}
```

Add GitHub, Discord, or LinkedIn by filling in their `url` values in the `socials` array. Empty URLs are hidden automatically, so no broken links are rendered.

### 3. Contact form

The form works without a backend by opening the visitor's email app with a prefilled message addressed to `profile.email`.

For direct delivery, create a `.env` file:

```bash
VITE_CONTACT_ENDPOINT=https://your-form-service.example.com/endpoint
```

The form will `POST` JSON with `{ name, email, message }` to that endpoint. Any form service that accepts a JSON POST can be used.

### 4. Projects

Edit `src/data/projects.ts`. Each project supports:

- title
- description
- category
- tools
- visual (`molecule`, `hud`, or `wave`)
- optional `href`

Sample projects are marked with `isPlaceholder: true` and render a visible `Sample` badge. Remove that flag when you replace them with real work. Cards without an `href` render no external link.

### 5. Gaming corner

Edit `src/data/gaming.ts` for gamer tag, platform, genre, playstyle, favourite games, and setup image.

To add a setup photo:

1. Add `public/images/setup.webp`.
2. Set `setup.src` to `"/images/setup.webp"`.
3. Update `setup.alt`.

### 6. SEO metadata

Update the title, description, canonical URL, Open Graph tags, and JSON-LD block in `index.html` once you have a real domain and name. Replace `public/og-image.jpg` with a 1200 × 630 social preview that reflects your final site.

`public/images/README.md` lists the recommended portrait and setup image sizes.

## Theme

Dark mode is the default. The theme is applied before React loads to avoid a flash, stored in `localStorage`, and can be switched with the toggle in the navbar.

Palette tokens live in `src/styles/index.css`. Light-mode muted text uses a slightly darker accessible variant than the decorative muted tone.

## Accessibility and motion

- Semantic sections and landmarks
- Keyboard-accessible navigation, mobile menu, and form
- Visible focus states
- Skip link
- `prefers-reduced-motion` support
- No horizontal scroll on small screens
- Touch-friendly controls

## Project structure

```text
src/
├─ components/
│  ├─ forms/
│  ├─ layout/
│  ├─ projects/
│  ├─ sections/
│  ├─ ui/
│  └─ visuals/
├─ data/
├─ hooks/
├─ lib/
├─ providers/
├─ styles/
└─ types/
```

All personal content is intentionally separated from presentation components.
