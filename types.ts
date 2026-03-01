export interface MemoryItem {
  age: number;
  text: string;
  isToday?: boolean;
}

export interface GuestbookEntry {
  id: string;
  name: string; // Optional, defaults to "Anonymous"
  message: string;
  timestamp: number;
}

export enum AppState {
  LANDING,
  READING,
  GUESTBOOK
}