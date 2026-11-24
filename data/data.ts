import raw from "./data.json";

/* Site data from data.json */
const furnest = raw.FurNest;
const s = furnest.sections;
const tpl = furnest.templateComponents["template-1"];

export const TEMPLATE_COMPONENTS = tpl;
export const fonts = furnest.fonts;
export const FONTS_HREF = fonts.googleFontsHref;
export const FONT_LINKS = fonts.links as Array<{ rel: string; href: string; crossOrigin?: "" | "anonymous" | "use-credentials" }>;

const headerKey = tpl.shared.Header as keyof typeof s.SiteChrome.variants;
const footerKey = tpl.shared.Footer as keyof typeof s.SiteChrome.variants;
const header = s.SiteChrome.variants[headerKey] as typeof s.SiteChrome.variants.FurNestHeader1;
const footer = s.SiteChrome.variants[footerKey] as typeof s.SiteChrome.variants.FurNestFooter1;
const homeVariant = s.Home.variants.FurNestHome1;
const mediaVariant = s.Media.variants.FurNestImages1;

export const SITE = header.site;
export const SITE_META = homeVariant.metadata;
export const BRAND = header.brand;
export const NAVBAR = header.navbar;
export const NAV_LINKS = header.navLinks;
export const NAV_CTA = header.cta;
export const FOOTER = footer;
export const IMG: Record<string, string> = mediaVariant.images;
export const VIDEOS: Record<string, string> = mediaVariant.videos;
export const HOME = homeVariant;

export const LAYOUT = furnest.layout;
export const TYPOGRAPHY = furnest.typography;
export const BRAND_THEME = furnest.brand;

/* Font classes */
export const BODY_FONT = fonts.body.className;
export const HEADING_FONT = fonts.heading.className;
export const HERO_FONT = fonts.hero.className;

/* Layout classes */
export const SITE_CONTAINER = LAYOUT.container;
export const SECTION_Y = LAYOUT.section;
export const SECTION_GAP = LAYOUT.sectionGap;

/* Contact link builder */
export const contactHref = (icon: string, value: string) => {
  if (icon === "phone") return `tel:${value.replace(/[^\d+]/g, "")}`;
  if (icon === "mail") return `mailto:${value}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
};
