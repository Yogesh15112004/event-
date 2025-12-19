export type UserRole = 'staff' | 'student';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  department: string;
  organizer: string;
  createdBy: string;
  createdAt: string;
}

export type EventStatus = 'upcoming' | 'today' | 'completed';

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}
