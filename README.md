# Ashish Misal — Portfolio

Personal portfolio built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons. The single-page homepage presents professional experience, skills, projects, education, contact details, LinkedIn presence, learning resources, milestones, and developer communities.

## Local development and production build

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

The production site is hosted at <https://portfolio-ashishmisal.vercel.app/>. No environment variables are currently required. Keep the existing Vercel deployment configuration and deploy through the existing workflow.

## Content management

Most portfolio content lives in `src/data/portfolioData.ts`. Update professional information, projects, experience, education, certifications, articles, communities, newsletter, milestones, achievement recognitions, professional metrics, and the three Topmate learning resources there. Components in `src/components` render the data; `src/pages/Index.tsx` controls homepage section order.

### Metrics and verification

Community figures are stored with their source URL and a human-readable verification note in the `communities` array. Recheck each public platform before updating the value and its verification date. Avoid adding values when they cannot be confirmed. The 500+ learning resource access milestone is an owner-reported historical achievement, not a live count.

### Adding or updating content

- Add an achievement or milestone to `milestones` with a category, description, and source URL.
- Add a community to `communities` with its public name, platform, description, URL, and verified metric. Use an empty metric only when the design is updated to omit it.
- Update the `newsletter` object for the title, tagline, or subscription URL. Edition counts and article URLs are intentionally omitted until verified.
- Add verified technical articles or learning resources to `articles`; keep distinct article links rather than inventing edition URLs.
- Update social URLs in `personalInfo`. The Instagram entry uses the supplied `ashish_misal_codes` account.
- Keep skill claims aligned with the existing `skills` list and verified professional background.
- `achievements` drives the three featured historical recognitions; `milestones` drives their compact timeline and the newsletter milestone. Leave ranking dates unset unless an exact date is verified.
- `learningResources` is the sole configuration for the AI Agents, DSA, and MERN Topmate product cards. Add only direct product links and verified product metadata. Product cover fields are optional; no cover is currently stored locally.

SEO title, description, canonical URL, social preview tags, and Person/ProfilePage JSON-LD are in `index.html`. Sitemap and crawler access are controlled by `public/robots.txt`; add a sitemap file if one is introduced.

## Current verification limits

The LinkedIn announcements are publicly readable, but their exact publication dates and original achievement images were not exposed in the public view. The Topmate profile verifies the DSA Ultimate Guide and Complete MERN Stack Handbook names and direct URLs; the AI Agents title appears in Topmate marketplace listings and its direct URL is owner-supplied. Product cover images were not added because the source pages did not expose reusable image files in this lookup. Ratings are omitted except the MERN product's public 4.8/10 listing. Newsletter subscriber/edition counts are omitted. The linked learning resource is not reproduced here.
