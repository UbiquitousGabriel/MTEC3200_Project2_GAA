import type { AppData, HelpRequest, User } from './types';

/**
 * Sample data: demo neighbors and their requests. They are SAVED to AsyncStorage
 * the first time the app opens (see storage.ts), so the map and Requests tab
 * aren't empty during testing. After that, every screen reads the saved copy.
 * Demo neighbors are marked isDemo and nobody can sign in as them.
 * Names are made up. They are not research participants.
 * Field meanings: DATABASE-SCHEMA.md.
 */

const hour = 60 * 60 * 1000;

const demoNeighbors: User[] = [
  { id: 'demo-rosa', name: 'Rosa', email: 'demo-rosa@heretohelp.local', neighborhood: 'Bed-Stuy', passwordHash: '', createdAt: 0, isDemo: true },
  { id: 'demo-dev', name: 'Dev', email: 'demo-dev@heretohelp.local', neighborhood: 'Bed-Stuy', passwordHash: '', createdAt: 0, isDemo: true },
  { id: 'demo-sam', name: 'Sam', email: 'demo-sam@heretohelp.local', neighborhood: 'Clinton Hill', passwordHash: '', createdAt: 0, isDemo: true },
  { id: 'demo-ana', name: 'Ana', email: 'demo-ana@heretohelp.local', neighborhood: 'Fort Greene', passwordHash: '', createdAt: 0, isDemo: true },
  { id: 'demo-lou', name: 'Lou', email: 'demo-lou@heretohelp.local', neighborhood: 'Bed-Stuy', passwordHash: '', createdAt: 0, isDemo: true },
];

function demoRequests(now: number): HelpRequest[] {
  return [
    { id: 'req-demo-1', ownerId: 'demo-rosa', title: 'Groceries up 4 flights', details: 'My knee is acting up and the elevator is out. About six bags to bring up from the lobby.', category: 'Errands', when: 'Today', area: 'Near Tompkins Ave', mapX: 0.2, mapY: 0.3, status: 'open', createdAt: now - 0.3 * hour },
    { id: 'req-demo-2', ownerId: 'demo-dev', title: 'Set up a new phone', details: 'Need someone patient to move my contacts and photos over and show me the basics.', category: 'Tech', when: 'This week', area: 'Near Nostrand Ave', mapX: 0.72, mapY: 0.34, status: 'open', createdAt: now - 1 * hour },
    { id: 'req-demo-3', ownerId: 'demo-sam', title: 'Move a couch to the curb', details: 'One more pair of hands to carry an old couch down two flights for bulk pickup.', category: 'Moving', when: 'This week', area: 'Near Classon Ave', mapX: 0.76, mapY: 0.6, status: 'open', createdAt: now - 3 * hour },
    { id: 'req-demo-4', ownerId: 'demo-ana', title: 'Walk my dog this week', details: 'Working late Wednesday and Thursday. My dog is friendly and walks slowly.', category: 'Pets', when: 'This week', area: 'Near Fort Greene Park', mapX: 0.14, mapY: 0.62, status: 'open', createdAt: now - 5 * hour },
    { id: 'req-demo-5', ownerId: 'demo-lou', title: 'Pick up a prescription', details: 'It is ready at the pharmacy on the corner. I can pay you back right away.', category: 'Errands', when: 'Today', area: 'Near Fulton St', mapX: 0.45, mapY: 0.46, status: 'open', createdAt: now - 2 * hour },
    // A finished request, so there is one "done" record next to the open ones. It isn't shown on the map.
    { id: 'req-demo-6', ownerId: 'demo-dev', title: 'Return my library books', details: 'Three books due back at the Macon branch.', category: 'Errands', when: 'This week', area: 'Near Lewis Ave', mapX: 0.3, mapY: 0.75, status: 'done', helperId: 'demo-ana', createdAt: now - 48 * hour },
  ];
}

/** Replies a demo neighbor sends after the first message, so a test chat feels real. */
export const demoReplies: Record<string, string> = {
  'demo-rosa': 'Oh, thank you! The elevator is still out. Meet me by the mailboxes in the lobby?',
  'demo-dev': 'That would be a huge help. Does tomorrow around noon work?',
  'demo-sam': 'Amazing, thanks! Saturday morning works best for me.',
  'demo-ana': 'Thank you! She is very gentle. I can introduce you two first.',
  'demo-lou': 'Bless you. It is under my name at the counter.',
};

export function createInitialData(now = Date.now()): AppData {
  return {
    version: 1,
    users: demoNeighbors,
    currentUserId: null,
    requests: demoRequests(now),
    threads: [],
    reports: [],
    passed: {},
    blocked: {},
  };
}
