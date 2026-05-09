export interface Leader {
  readonly id: number;
  readonly name: string;
  readonly role: string;
  readonly imageUrl: string;
  readonly quote?: string; // Optional property
}

export interface Partner {
  readonly id: number;
  readonly name: string;
  readonly logoUrl: string;
}