
export type Step = 'PHONE' | 'LOCATION' | 'INTERESTS' | 'BUSINESS_SEARCH' | 'SUCCESS';

export interface UserProfile {
  email: string;
  name: string;
  age: string;
  gender: string;
  area: string;
  city: string;
  interests: string[];
}

export const INTEREST_OPTIONS = [
  { id: 'fashion', label: 'Fashion', icon: 'shirt' },
  { id: 'tech', label: 'Tech', icon: 'monitor' },
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'food', label: 'Food', icon: 'utensils' },
  { id: 'fitness', label: 'Fitness', icon: 'dumbbell' },
  { id: 'books', label: 'Books', icon: 'book-open' },
];
