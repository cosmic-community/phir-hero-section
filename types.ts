export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicFile {
  url: string;
  imgix_url: string;
}

export type BadgePosition = 'Bottom Right' | 'Center Right' | 'Center' | 'Bottom Center';

export interface HeroSection extends CosmicObject {
  type: 'hero-section';
  metadata: {
    hero_artwork_image?: CosmicFile;
    dark_background_color?: string;
    light_glow_color?: string;
    glow_intensity?: number;
    badge_image?: CosmicFile;
    badge_position?: BadgePosition | { key: string; value: string } | string;
    badge_overlaps_artwork?: boolean;
    min_height?: string;
    artwork_entrance?: string;
    badge_entrance?: string;
    mouse_parallax?: boolean;
    scroll_effect?: boolean;
  };
}

export interface Navbar extends CosmicObject {
  type: 'navbar';
  metadata: {
    logo?: CosmicFile;
    cta_button_label?: string;
    cta_button_link?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}