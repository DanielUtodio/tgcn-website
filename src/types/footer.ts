export interface FooterLink {
  readonly label: string;
  readonly href: string;
}

export interface FooterSection {
  readonly title: string;
  readonly links: FooterLink[];
}