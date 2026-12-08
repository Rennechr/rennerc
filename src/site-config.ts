const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const canonicalUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig = {
  contactEmail: contactEmail && /^[^\s@?&#/]+@[^\s@?&#/]+\.[^\s@?&#/]+$/.test(contactEmail) ? contactEmail : null,
  origin: canonicalUrl ? new URL(canonicalUrl).origin : null,
  portrait: null as { src: string; width: number; height: number } | null,
  imprint: {
    address: "",
    registerCourt: "",
    registerNumber: "",
    taxId: "",
  },
};

export const projectPath = (slug: string) => `/projekte/${slug}/`;
