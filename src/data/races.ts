export interface Race {
  name: string;
  date?: string;
  url?: string;
}

export interface RaceTable {
  heading?: string;
  races: Race[];
  note?: string;
}

export interface RaceCategory {
  /** Used in URLs, e.g. /race-schedule/#national */
  id: string;
  label: string;
  intro?: string;
  tables: RaceTable[];
}

/** Shown above the schedule. Clear `seasonNote` once the dates below are current. */
export const season = '2026';
export const seasonNote = 'The 2026 season has wrapped. Next year’s schedule is on its way.';

const shelbyville = 'https://www.trisignup.com/Race/KY/Shelbyville/2022ShelbyvilleTriathlonSeries';
const tuxbro = 'http://www.tuxbro.com/triathlons.html';

export const raceCategories: RaceCategory[] = [
  {
    id: 'national',
    label: 'National Races',
    intro: 'Our National Races is where we are hoping to have our biggest turnout to race…',
    tables: [
      {
        races: [
          { name: '70.3 Chattanooga', date: 'May 17th', url: 'https://www.ironman.com/im703-chattanooga' },
          { name: '70.3 North Carolina', date: 'Oct. 17th', url: 'https://www.ironman.com/races/im703-north-carolina' },
        ],
      },
    ],
  },
  {
    id: 'team',
    label: 'NXT LVL Team Camp',
    intro:
      'Team camp is something you don’t want to miss. This will take place on Friday night and finish off on Sunday morning by racing in the Shelbyville Sprint Race #2. This weekend will be filled with workouts, food, and general sessions with race specific topics. Mark your calendars!',
    tables: [
      {
        races: [
          { name: 'Shelbyville Sprint Series #2', date: 'March 29th', url: shelbyville },
        ],
        note: 'Nearby hotels: Holiday Inn, Tru by Hilton and Hilton Garden Inn. All are close to most group activities.',
      },
    ],
  },
  {
    id: 'regional',
    label: 'Regional Races',
    intro:
      'These races are races where we either know that we will have several teammates racing or believe that there will be a good chance of several athletes racing them. There is no pressure to race these. You should race what you are excited about.',
    tables: [
      {
        races: [
          { name: '70.3 Dallas', date: 'March 15th', url: 'https://www.ironman.com/races/im703-dallas-little-elm' },
          { name: '70.3 Oceanside', date: 'March 28th', url: 'https://www.ironman.com/races/im703-oceanside' },
          { name: '70.3 CDA', date: 'June 21st', url: 'https://www.ironman.com/races/im703-coeur-dalene' },
          { name: '70.3 Muncie', date: 'July 11th', url: 'https://www.ironman.com/im703-muncie' },
        ],
      },
    ],
  },
  {
    id: 'ironman',
    label: 'Ironman & World Champs',
    tables: [
      {
        races: [
          { name: '70.3 WC Nice, France', date: 'Sept. 12-13th', url: 'https://www.ironman.com/im703-world-championship-2025' },
          { name: 'IM Chattanooga', date: 'Sept. 27th', url: 'https://www.ironman.com/im-chattanooga' },
        ],
      },
    ],
  },
  {
    id: 'marathons',
    label: 'Marathons',
    tables: [
      {
        races: [
          { name: 'Mesa Marathon', date: 'Feb. 14th', url: 'https://mesamarathon.com/' },
          { name: 'Carmel Marathon', date: 'April 18th', url: 'https://www.carmelmarathon.com/' },
          { name: 'Monumental Marathon', date: 'Nov. 7th', url: 'https://monumentalmarathon.com/' },
        ],
      },
    ],
  },
  {
    id: 'local',
    label: 'Local Races',
    tables: [
      {
        heading: 'Local Races: Louisville',
        races: [
          { name: 'Shelbyville Tri Series (3 races)', date: 'March 1st, 29th, & April 19th', url: shelbyville },
          { name: 'Derby Mini & Full Marathon', date: 'April 25th', url: 'https://derbyfestivalmarathon.com/' },
          { name: 'Tri Louisville', date: 'July 12th', url: 'https://www.magicsportsusa.com/events/tri-louisville' },
        ],
      },
      {
        heading: 'Local Races: Indianapolis',
        races: [
          { name: 'Indy Mini & Marathon', date: 'May 2nd', url: 'https://indymini.com/' },
          { name: 'Eagle Creek Tri Series (3 Races)', date: 'July 18th, Aug. 1st & 22nd', url: tuxbro },
          { name: 'Go Girl Tri', date: 'Aug 29th', url: tuxbro },
        ],
      },
      {
        heading: 'Local Races: PNW',
        races: [{ name: 'Napa Valley Marathon', date: 'March 1st', url: 'https://napavalleymarathon.org/' }],
      },
    ],
  },
];
