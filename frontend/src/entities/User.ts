export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  tier: 'MEMBER' | 'VIP ARCHITECT';
  joinedAt: string;
}
