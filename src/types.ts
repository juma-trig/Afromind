export interface User {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  bio?: string;
  headline?: string;
  skills: string[];
  interests: string[];
  isPremium: boolean;
  greencoins: number;
  internetBundles: number;
  connections: string[];
  stats: {
    views: number;
    apprenticeships: number;
  };
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto?: string;
  content: string;
  type: 'text' | 'image' | 'video';
  mediaUrl?: string;
  likes: number;
  commentsCount: number;
  createdAt: any;
}

export interface Apprenticeship {
  id: string;
  title: string;
  company: string;
  logo?: string;
  description: string;
  requirements: string[];
  skills: string[];
  location: string;
  salary: string;
  isSponsored: boolean;
  type: 'course' | 'practice' | 'both';
  provider: 'corporate' | 'institution' | 'smb';
  postedAt: any;
}

export interface ApprenticeRanking {
  userId: string;
  displayName: string;
  photoURL?: string;
  grit: number;
  discipline: number;
  creativity: number;
  financialLiteracy: number;
  totalScore: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Language {
  id: string;
  name: string;
  flag: string;
  students: number;
}

export interface Application {
  id: string;
  apprenticeshipId: string;
  userId: string;
  status: 'pending' | 'accepted' | 'rejected';
  coverLetter: string;
  appliedAt: any;
}

export interface NavItem {
  label: string;
  icon: any;
  path: string;
}
