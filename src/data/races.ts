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
export const season = '2027';
export const seasonNote = '';

const shelbyville = 'https://www.trisignup.com/Race/KY/Shelbyville/2022ShelbyvilleTriathlonSeries';

export const raceCategories: RaceCategory[] = [
  {
    id: 'national',
    label: 'National Races',
    intro: 'Our National Races is where we are hoping to have our biggest turnout to race…',
    tables: [
      {
        races: [
          { name: '70.3 Rockford', date: 'June 13th', url: 'https://www.ironman.com/races/im703-rockford-illinois' },
          { name: '70.3 Michigan', date: 'Sept. 19th', url: 'https://www.ironman.com/races/im703-michigan' },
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
          { name: 'Team Retreat', date: 'March 19-21st' },
          { name: 'Shelbyville Sprint Series #2', date: 'March 21st', url: shelbyville },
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
          { name: '70.3 Chattanooga', date: 'May 16th', url: 'https://www.ironman.com/races/im703-chattanooga' },
          { name: '70.3 Muncie', date: 'July 10th', url: 'https://www.ironman.com/im703-muncie' },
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
          { name: '70.3 WC Chattanooga, TN', date: 'Aug. 28-29th', url: 'https://www.ironman.com/races/im703-world-championship-2027' },
          { name: 'IM World Championship, Kona', date: 'Oct. 9th', url: 'https://www.ironman.com/races/im-world-championship-kona' },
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
          { name: 'Boston Marathon', date: 'April 19th', url: 'https://www.baa.org/races/boston-marathon/' },
          { name: 'Chicago Marathon', date: 'Oct. 10th', url: 'https://www.chicagomarathon.com/' },
          { name: 'Monumental Marathon', date: 'Nov. 6th', url: 'https://monumentalmarathon.com/' },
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
          { name: 'Shelbyville Tri Series (3 races)', date: 'Feb. 28th, March 21st, & April 18th', url: shelbyville },
          { name: 'Derby Mini & Full Marathon', date: 'April 24th', url: 'https://derbyfestivalmarathon.com/' },
          { name: 'Tri Louisville', date: 'July 11th', url: 'https://www.magicsportsusa.com/events/tri-louisville' },
        ],
      },
      {
        heading: 'Local Races: Indianapolis',
        races: [{ name: 'Muncie Tri Festival: Sprint, Olympic, 70.3', date: 'May 23rd', url: 'https://www.active.com/selma-in/duathlon/races/muncie-sprint-olympic-and-half-iron-triathlon-2027' }],
      },
      {
        heading: 'Local Races: Marietta',
        races: [{ name: 'American TTT', date: 'May 21st-23rd', url: 'https://www.americantriple-t.com/' }],
      },
    ],
  },
];
