import type { FooterSection } from '../types/footer';

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "About GCN",
    links: [
      { label: "Our Mission", href: "/mission" },
      { label: "Leadership Team", href: "/leaders" },
      { label: "Impact Report", href: "/impact" },
      { label: "Partnerships", href: "/partners" },
    ],
  },
  {
    title: "Expressions",
    links: [
      { label: "Leadership & Discipleship", href: "/discipleship" },
      { label: "Business & Entrepreneurship", href: "/business" },
      { label: "Media & Creativity", href: "/media" },
      { label: "View All Expressions", href: "/expressions" },
    ],
  },
];