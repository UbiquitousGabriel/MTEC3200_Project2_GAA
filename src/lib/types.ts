/** The shapes of the app's data. They mirror the Supabase tables in supabase/schema.sql. */

export type Category = 'Errands' | 'Moving' | 'Tech' | 'Pets' | 'Rides' | 'Other';
export type When = 'Now' | 'Today' | 'This week';

export type User = {
  id: string;
  name: string;
  /** Only filled in for the signed-in person. Other people's emails are never loaded. */
  email?: string;
  neighborhood: string;
  createdAt: number;
  /** Demo neighbors come from supabase/seed.sql. Nobody can sign in as them. */
  isDemo?: boolean;
};

export type RequestStatus = 'open' | 'matched' | 'done';

export type HelpRequest = {
  id: string;
  ownerId: string;
  title: string;
  details: string;
  category: Category;
  when: When;
  area: string; // general area only, never an exact address
  /** Where the pin goes on the map: latitude and longitude, blurred to about a block (src/lib/location.ts). */
  lat: number;
  lng: number;
  status: RequestStatus;
  helperId?: string;
  createdAt: number;
};

export type Message = {
  id: string;
  fromId: string;
  text: string;
  at: number;
};

/** A chat opens when someone offers help on a request. */
export type Thread = {
  id: string;
  requestId: string;
  askerId: string;
  helperId: string;
  messages: Message[];
  /** Buddy system: name of a trusted person each side shared the meet-up with. */
  buddies: Record<string, string>;
};

export type Report = {
  id: string;
  reporterId: string;
  reportedUserId: string;
  requestId?: string;
  reason: string;
  at: number;
};

/** Everything the signed-in person can see, loaded from Supabase (src/lib/database.ts). */
export type AppData = {
  users: User[];
  currentUserId: string | null;
  requests: HelpRequest[];
  threads: Thread[];
  reports: Report[];
  /** Request ids each user passed on in the Requests tab. */
  passed: Record<string, string[]>;
  /** User ids each user has blocked (by reporting). */
  blocked: Record<string, string[]>;
};
