export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly hasContent: boolean; // Useful for the "Fountain of Life" case
}

export const ABOUT_LINKS: NavLinkItem[] = [
  { label: "Mission & Vision", href: "/about/mission-vision", hasContent: true },
  { label: "Gallery", href: "/about/gallery", hasContent: true }, // Updated path
];

export const EXPRESSION_LINKS: NavLinkItem[] = [
  { label: "Kingdom Business Hub", href: "/expressions/kingdom-business-hub", hasContent: true },
  { label: "The Vine Press House", href: "/expressions/press-house", hasContent: true },
  { label: "Kingdom Whisperers", href: "/expressions/whisperers", hasContent: true },
  { label: "Chasers Media", href: "/expressions/chasers-media", hasContent: true },
  { label: "Forerunners Nation", href: "/expressions/forerunners", hasContent: true },
  { label: "Servant Leaders", href: "/expressions/servant-leaders", hasContent: true },
  { label: "Fountain of Life Foundation", href: "/expressions/fountain-of-life", hasContent: false },
];