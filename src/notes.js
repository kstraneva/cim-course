import { MILE } from './course.js';

// Hand-written notes. Mile positions and grades come from the course profile in src/data/cim.json.
export const NOTES = [
  { mile: 0, title: 'Start · Folsom', text: 'The race starts on Folsom-Auburn Road at about 358 ft (109 m), the highest point of the course. The first 0.8 mi drops 20 m (67 ft), so it feels effortless. Hold back.' },
  { mile: 1.2, title: 'Early rollers', text: 'Between miles 0.8 and 1.9 the road goes up and down three times. The biggest rise is about +10 m (31 ft) at 2.7% near mile 0.9, and the sharpest drop is -10 m at 3.5% around mile 1.5. Short and sharp rather than long.' },
  { mile: 2.8, title: 'Long early descent', text: 'Oak Avenue falls about 30 m (97 ft) from mile 2 to mile 3.7. It is gentle, around 1%, and easy to run too fast. The quads pay for it later.' },
  { mile: 6, title: 'Fair Oaks Boulevard', text: 'The route joins Fair Oaks Boulevard in Citrus Heights near mile 6 and stays on it through Fair Oaks, Carmichael and Arden-Arcade until around mile 21.' },
  { mile: 7.4, title: 'First real uphill', text: 'About +12 m (39 ft) at 2.3% over 0.3 mi, the first sustained climb after the early rollers. It is followed by a long, gentle rise of +14 m (46 ft) from mile 8 to mile 9. Keep the effort steady and let the pace slip a little.' },
  { mile: 10.5, title: 'Roll in, drop, climb out', text: 'A 2.7% rise to mile 10.6 leads into a steep drop: 25 m (83 ft) at 3.3% down to a low point near mile 11.1.' },
  { mile: 11.3, title: 'Biggest hill on the course', text: 'The climb out of that dip gains 14 m (46 ft) at 2.4% between miles 11.1 and 11.4. It is the largest single climb here, and it is short.' },
  { mile: 13.1, title: 'Halfway · Carmichael', text: 'Halfway at 13.1 mi in Carmichael, about 38 m (125 ft) above sea level. Almost all the climbing is behind you.' },
  { mile: 18, title: 'Flat and fast', text: 'From mile 15 to mile 21.7 the course eases down 25 m (81 ft), a grade of only about 0.2%. It is effectively flat.' },
  { mile: 21.2, title: 'Last rise', text: 'A gentle rise of about 6 m (19 ft) from mile 20.8 to mile 21.7. It is the final uphill of the race and barely noticeable.' },
  { mile: 22.5, title: 'J Street · East Sacramento', text: 'Past mile 22 the course turns onto J Street through East Sacramento. It is flat: the last 4.4 miles stay within about 5 m (16 ft) of the finish elevation.' },
  { mile: 25, title: 'L Street · Midtown', text: 'The course runs along L Street through Midtown into downtown. It is flat all the way into downtown.' },
  { mile: 26.2, title: 'Finish · Capitol Mall', text: 'The finish is on Capitol Mall at about 36 ft (11 m). From start to finish the course drops about 322 ft (98 m) by this data. Published figures range from 316 to 366 ft.' },
].map((n) => ({ ...n, d: Math.min(n.mile * MILE, 42195) }));
