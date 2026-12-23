import worldsNice from '../assets/photos/worlds-nice.jpg';
import groupRun from '../assets/photos/group-run.jpg';
import teamBanner from '../assets/photos/team-banner.jpg';

/** `id` goes in the link to the contact form, which then preselects that service. */
export const coachingServices = [
  {
    id: 'multisport',
    title: 'Multisport coaching',
    text: 'Individualized swim, bike, run and strength coaching tailored to your schedule and goals.',
    image: worldsNice,
    alt: 'NXT LVL athletes wearing their medals after the 70.3 World Championship in Nice',
    focus: '50% 40%',
  },
  {
    id: 'single-sport',
    title: 'Single sport coaching',
    text: 'Coaching for one sport, plus strength training, tailored to your schedule and goals.',
    image: groupRun,
    alt: 'NXT LVL athletes running together in team kit',
    focus: '50% 40%',
  },
  {
    id: 'race-plan',
    title: 'Team race plans',
    text: 'A pre-made plan for one of our team races, with a monthly group call with a coach.',
    image: teamBanner,
    alt: 'NXT LVL teammates in race kit under the team banner',
    focus: '50% 50%',
  },
];

export const teamServices = [
  {
    id: 'team',
    title: 'Team NXT LVL',
    text: 'Supported group workouts, camps, gear, race support and discounts.',
  },
  {
    id: 'camp',
    title: 'Team camp',
    text: 'A big training event where you learn, grow and connect with fellow athletes.',
  },
  {
    id: 'training-day',
    title: 'Supported training days',
    text: 'Join one of our big supported workout days for a small fee.',
  },
];
