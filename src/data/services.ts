import finish from '../assets/photos/finish.jpg';
import run from '../assets/photos/run.jpg';
import nightFinish from '../assets/photos/night-finish.jpg';

/** `id` goes in the link to the contact form, which then preselects that service. */
export const coachingServices = [
  {
    id: 'multisport',
    title: 'Multisport coaching',
    text: 'Individualized swim, bike, run and strength coaching tailored to your schedule and goals.',
    image: finish,
    alt: 'NXT LVL athlete celebrating in the rain in front of a cheering crowd at an Ironman race',
    focus: '50% 45%',
  },
  {
    id: 'single-sport',
    title: 'Single sport coaching',
    text: 'Coaching for one sport, plus strength training, tailored to your schedule and goals.',
    image: run,
    alt: 'NXT LVL runner smiling mid-race',
    focus: '45% 15%',
  },
  {
    id: 'race-plan',
    title: 'Team race plans',
    text: 'A pre-made plan for one of our team races, with a monthly group call with a coach.',
    image: nightFinish,
    alt: 'NXT LVL athlete running toward the finish line at night',
    focus: '50% 25%',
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
