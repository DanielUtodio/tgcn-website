export interface Cardinal {
  readonly title: string;
  readonly description: string;
}

export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly imageUrl: string;
  readonly social?: {
    linkedin?: string;
    email?: string;
  };
}