
export type Friend = 'Ana' | 'JC' | 'Jenni' | 'Kiki' | 'Cathy' | 'Gabbo';

export enum MeetupReason {
  Dinner = 'Cena',
  Birthday = 'Cumpleaños',
  Christmas = 'Navidad',
  General = 'Porque sí',
}

export interface Meetup {
  id: string;
  creator: Friend;
  date: string;
  location: string;
  reason: MeetupReason;
  witness: Friend;
  guest?: string;
}
