/**
 * Site configuration 鈥?the single source of truth for game-specific metadata.
 *
 * 馃憠 APPLY TEMPLATE: Change every field here when building a new game wiki.
 * This is part of the CONFIG LAYER 鈥?framework code reads from here, never the reverse.
 */

export interface SiteConfig {
  /** Full site name, used in <title> suffix and Organization JSON-LD. e.g. "Anvil Quest Wiki" */
  name: string;
  /** Short name for PWA manifest and mobile logo. e.g. "AQ Wiki" */
  shortName: string;
  /** Site description for Organization JSON-LD and og:site_name. */
  description: string;
  /** Domain without protocol or trailing slash. e.g. "anvilquestwiki.wiki" */
  domain: string;
  /** Hero tagline shown under the site title. */
  tagline: string;
  /** Copyright / legal disclaimer line shown in footer. */
  legalNotice: string;
  social: {
    /** Official game website URL (the game itself, not the wiki). */
    official: string;
    discord?: string;
    youtube?: string;
    twitter?: string;
    reddit?: string;
  };
  /**
   * Canonical URLs about the GAME (Steam page, official site, Wikipedia entry鈥?.
   * Emitted as Organization JSON-LD `sameAs` 鈥?helps Google / AI engines link
   * this wiki to the game's knowledge-graph entity.
   */
  sameAs?: string[];
  game: {
    /** Full game name. */
    name: string;
    /** Platform: "Roblox" | "Steam" | "Epic Games" | "Mobile" | ... */
    platform: string;
    /** Developer / studio name. */
    developer: string;
    /** Genre description. */
    genre: string;
    /** ISO release date (optional). */
    releaseDate?: string;
  };
  /**
   * Dimensions of the default OG/Twitter share image (public/images/hero.webp).
   * Emitted as og:image:width / og:image:height so social crawlers can render
   * the share card without downloading the image first.
   */
  ogImageWidth: number;
  ogImageHeight: number;
  /** Default author name for articles without an explicit `author` in frontmatter (E-E-A-T signal). */
  defaultAuthor?: string;
}

export const site: SiteConfig = {
  name: 'Exark Wiki',
  shortName: 'Exark Wiki',
  description: 'Exark fan wiki with beginner guides, Great Houses, buildings, crew, relics, builds, and patch notes.',
  domain: 'exarkwiki.online',
  tagline: 'Build your ark. Survive the voyage.',
  legalNotice: 'Exark Wiki is a fan-made community site. Not affiliated with or endorsed by the game developer.',
  social: {
    official: 'https://store.steampowered.com/app/3435610/Exark/',
    discord: 'https://discord.gg/q6wqtaenNp',
  },
  sameAs: [
    'https://store.steampowered.com/app/3435610/Exark/',
    'https://goblinzstudio.com/game/exark/',
    'https://discord.gg/q6wqtaenNp',
  ],
  game: {
    name: 'Exark',
    platform: 'Steam',
    developer: 'Robot Cat Limited',
    genre: 'Auto Battler / Engine Builder',
    releaseDate: '2026-08-18',
  },
  // og:image dims of the SHIPPED hero.webp 鈥?if you replace public/images/hero.webp,
  // update these in src/config/site.ts to match (wrong dims mis-crop share cards).
  ogImageWidth: 1200,
  ogImageHeight: 630,
  defaultAuthor: 'Exark Wiki Editorial Team',
};

/** Absolute site URL (no trailing slash). Falls back to the Astro `site` config. */
export const siteUrl: string = (process.env.SITE_URL || `https://${site.domain}`).replace(
  /\/$/,
  '',
);
