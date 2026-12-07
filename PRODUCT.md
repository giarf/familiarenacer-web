# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: donors and volunteers.** People, mostly in Chile, deciding whether to give to Centro Renacer (a one-time gift or a monthly contribution) or to volunteer. They usually arrive on a phone from WhatsApp, Instagram, or Facebook, often through a specific campaign link such as the Lukatón or Navidad Solidaria.
- **Secondary, a close second: families who need support.** People in Quillota looking for a program (Comedor Solidario, Canasta Familiar, Ropero Solidario, children's programs) and what it offers.
- **Also: companies and institutions.** Businesses, the municipality, and foundations checking Renacer's credibility before partnering or giving, usually on a computer.

## Product Purpose

The public website of the Centro de Acogida para la Familia Renacer in Quillota, Chile. It shows what Renacer does through its programs, history, and campaigns, and turns visits into support: one-time and monthly giving, campaign gifts, and volunteering. Success means more recurring and campaign contributions, more volunteers, and families finding the help they need.

## Positioning

- **Local history:** founded on 2 December 2002 in Quillota, with more than twenty years of continuous presence and named Hijo Ilustre de Quillota in 2011. Continuity and local roots are the central claim.
- **A work of God from beginning to end:** Renacer understands itself as a work of faith. This identity is present but sober: it is named clearly in the history and mission, and it does not dominate the donation or program pages.

## Operating Context

- Giving goes through Reveniu checkout links: custom links for single gifts and for monthly contribution tiers.
- Contact: WhatsApp +56 9 7623 3481, contacto@familiarenacer.cl, Instagram `familia.renacer`, Facebook.
- Seasonal campaigns, such as the Lukatón Navideña, Navidad Solidaria, Cena Navideña, Fiestas Patrias, and emergency drives like the Lanco fire collection, get their own pages or redirects and change during the year.
- Staff edit program content through Keystatic, behind a simple admin login.

## Capabilities and Constraints

- Astro 5 with server output on the Node adapter (standalone, Dockerized), React for Keystatic, and Lucide icons.
- Programs are a Keystatic collection (`src/content/programas/*.yaml`) with these fields: status (Activo, Vacaciones, Anual, Temporada, En planificación), card description, icon, order, whether the program has its own page, an optional external link, and page content. There are currently 12 programs. Program pages are built from this content, so new designs must work with whatever editors enter.
- The site is in Spanish (Chile).
- Must work mobile-first, since most traffic is phones, and must still look credible on desktop for companies.

## Brand Commitments

- **Names:** "Renacer" and "Centro de Acogida para la Familia Renacer". The logo is at `src/assets/logo-renacer-sin-fondo.png`.
- **Color:** the brand color is the logo's royal blue, `--brand: #0834b7` in `src/styles/global.css`. New pages should anchor on this blue.
- **Voice:** warm, close, and respectful, built around *acogida*, *dignidad*, *solidaridad*, and *amor al prójimo*.
- **Faith:** present but sober (see Positioning).

## Evidence on Hand

- History milestones (2002 founding, 2003 municipal *comodato*, 2004 World Mission infrastructure, 2011 Hijo Ilustre and the winter shelter) and an archive photo gallery in `public/uploads/historia/`.
- Program photos in `src/assets/<programa>/` and `public/uploads/programas/`, plus the hero video `public/assets/hero-landing.mp4` and the panorama `public/assets/panorama-renacer.jpg`.
- Program facts from the YAML files, for example the Comedor Solidario serves about 60 lunches three times a week in more than 10 areas of the city and started in 2017.
- **Not on hand:** testimonials, audited impact figures, financial reports, and named corporate partners (other than the Municipality of Quillota and World Mission in the history). Do not invent them.

## Product Principles

1. Make giving and volunteering the easiest path on every page, without making families who need help feel like a backdrop.
2. Show dignity: portray the people Renacer serves with respect, never as objects of pity.
3. Let twenty years of real local history and real photos carry the credibility, not inflated numbers.
4. Keep faith present and sincere, and sober.
5. Content must hold up to editing by non-technical staff through Keystatic.

## Accessibility & Inclusion

Mobile-first, for traffic from WhatsApp and social media, with a credible desktop experience for companies. Meet WCAG AA as the baseline.
