import buffalo from '../assets/sponsors/buffalo.png';
import sueDistractedDriver from '../assets/sponsors/sue-distracted-driver.png';
import jlw from '../assets/sponsors/jlw.png';
import corrugated from '../assets/sponsors/corrugated-partners.png';
import linderTrust from '../assets/sponsors/linder-trust.png';
import gngTrust from '../assets/sponsors/gng-trust.png';
import meineke from '../assets/sponsors/meineke.png';
import indianaOral from '../assets/sponsors/indiana-oral-surgery.png';
import whiteRiver from '../assets/sponsors/white-river-endodontics.png';
import rdn from '../assets/sponsors/rdn-performance.png';
import restoration from '../assets/sponsors/restoration-health.png';
import wmp from '../assets/sponsors/wmp-financial.png';
import tempo from '../assets/sponsors/tempo.png';
import rip from '../assets/sponsors/rip-cold-brew.png';
import cervelo from '../assets/sponsors/cervelo.png';
import zipp from '../assets/sponsors/zipp.png';

/** `width` is the logo's desktop display width in px. */
export const sponsorTiers = [
  {
    label: 'Level 1',
    logos: [
      { name: 'Buffalo Building Better', image: buffalo, width: 111 },
      { name: 'SueDistractedDriver.com', image: sueDistractedDriver, width: 197 },
      { name: 'Johnson Lawrence Walker Insurance Agency', image: jlw, width: 170 },
      { name: 'Corrugated Partners Group', image: corrugated, width: 211 },
    ],
  },
  {
    label: 'Level 2',
    logos: [
      { name: 'Steve & Iris Linder Trust', image: linderTrust, width: 245 },
      { name: 'GNG Trust', image: gngTrust, width: 176 },
      { name: 'Meineke', image: meineke, width: 289 },
    ],
  },
  {
    label: 'Level 3',
    logos: [
      { name: 'Indiana Oral & Maxillofacial Surgery Associates', image: indianaOral, width: 201 },
      { name: 'White River Endodontics', image: whiteRiver, width: 164 },
      { name: 'RDN Performance', image: rdn, width: 78 },
      { name: 'Restoration Health', image: restoration, width: 128 },
      { name: 'WMP Financial Group', image: wmp, width: 104 },
    ],
  },
  {
    // The WordPress site labels this last row "Level 1" again.
    label: 'Level 1',
    logos: [
      { name: 'Tempo Sports Rehab', image: tempo, width: 108 },
      { name: 'RIP Cold Brew', image: rip, width: 228 },
      { name: 'Cervélo', image: cervelo, width: 174 },
      { name: 'Zipp', image: zipp, width: 176 },
    ],
  },
];
