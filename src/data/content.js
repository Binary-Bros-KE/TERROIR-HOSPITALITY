import {COL} from '../lib.js';
// All five disciplines and four programs, used on every page.
export const DISC = [
  {id: 'wine', n: 'Wine', c: COL.wine, t: '#fff', x: 'Wine knowledge, service, pairing, recommending and selling.', long: 'A guest who asks "what goes with this?" should get a confident answer and a good glass.', li: ['Wine knowledge', 'Service', 'Food pairing', 'Recommending', 'Selling'], m: 'Pour volume, service sequence, and matching a wine to a dish on your menu.', p: 'wineman|4:3|Sommelier practice at the table|wine'},
  {id: 'coffee', n: 'Coffee', c: COL.coffee, t: '#fff', x: 'Espresso, milk, brewing, calibration and machine care.', long: 'Breakfast is often the last thing a guest remembers. The coffee should be as good at 6 am as it is at noon.', li: ['Espresso', 'Milk', 'Brewing', 'Calibration', 'Machine care'], m: 'Dose, yield, shot time and milk texture, cup after cup.', p: 'latte|4:3|Pouring milk into an espresso|coffee'},
  {id: 'mixology', n: 'Mixology', c: COL.orange, t: '#fff', x: 'Classic and signature cocktails, zero-proof drinks, bar efficiency and pour control.', long: 'From a proper classic to a zero-proof list people order twice, made quickly and made the same every time.', li: ['Classic cocktails', 'Signature cocktails', 'Zero-proof drinks', 'Bar efficiency', 'Pour control'], m: 'Free-pour accuracy, time per order, and taste against the recipe.', p: 'bar|4:3|Cocktail practice behind the bar|orange'},
  {id: 'hospitality', n: 'Hospitality', c: COL.brass, t: COL.ink, x: 'Guest service, upselling, complaint handling, grooming and teamwork.', long: 'The welcome, the eye contact, the calm response when something goes wrong. We practise all of it, out loud.', li: ['Guest service', 'Upselling', 'Complaint handling', 'Grooming', 'Teamwork'], m: 'Role-play assessments and mystery-guest visits.', p: 'tray|4:3|Service practice on the floor|brass'},
  {id: 'leadership', n: 'Leadership', c: COL.green, t: '#fff', x: 'Team leadership, shift management, coaching, cost control, scheduling and performance reviews.', long: 'Standards last when supervisors can teach them. We train the people who run the shift.', li: ['Team leadership', 'Shift management', 'Coaching', 'Cost control', 'Scheduling', 'Performance reviews'], m: 'Observed briefings, a working roster, and a coached review.', p: 'team|4:3|Supervisor leading a pre-shift briefing|green'},
];
// the discipline the home page hero opens on
export const OPEN = DISC.findIndex(d => d.id == 'hospitality');
export const PROG = [
  {n: 'Pre-Opening Team Training', w: 'Before you open', x: 'Full team readiness before a new venue opens its doors.', p: 'glasses|4:5|Setting up before opening night|wine', d: [['Suits', 'New hotels, restaurants, lodges and cafés'], ['When', 'In the weeks before your first service'], ['Covers', 'Every discipline your concept needs, from the floor to the managers'], ['You finish with', 'A team that has already run the service together']]},
  {n: 'All-Round Skills Program', w: 'Multi-day', x: 'Multi-day training across coffee, wine, mixology and service.', p: 'latte|4:5|Barista session on site|coffee', d: [['Suits', 'Working venues that want every station to improve'], ['When', 'In your quiet hours, over several days'], ['Covers', 'Coffee, wine, mixology and service'], ['You finish with', 'Before-and-after scores for each trainee']]},
  {n: 'Supervisor and Manager Program', w: 'For leaders', x: 'Leaders who coach their teams, control costs and keep standards high.', p: 'team|4:5|Supervisors in a coaching session|green', d: [['Suits', 'New supervisors, and managers who came up from the floor'], ['When', 'Alongside normal shifts'], ['Covers', 'Coaching, shift management, cost control, scheduling and reviews'], ['You finish with', 'Leaders who can hold the standard without us']]},
  {n: 'Monthly Training Retainer', w: 'Every month', x: 'Regular visits to train new staff and refresh existing teams.', p: 'tray|4:5|Monthly refresher with the service team|brass', d: [['Suits', 'Venues with regular new starters, and groups with several sites'], ['When', 'A planned visit each month'], ['Covers', 'Whatever the last scores say needs work'], ['You finish with', 'A standard that survives staff turnover']]},
];
// The photo library: file in src/photos, gallery filter, size, caption (also the alt text)
export const TAGS = [['wine', 'Wine'], ['coffee', 'Coffee'], ['mixology', 'Mixology'], ['service', 'Service']];
export const GALLERY = [
  ['service-team-bar', 'service', 1600, 841, 'Service trainees ready for a session behind the bar'],
  ['sparkling-on-ice', 'wine', 1200, 1600, 'Sparkling wines on ice before a tasting'],
  ['coffee-cupping', 'coffee', 1600, 1200, 'A coffee cupping with a mixed group'],
  ['wine-pour', 'wine', 1392, 928, 'Pouring a tasting measure'],
  ['hotel-cafe-team', 'coffee', 1600, 1200, 'Coffee training with a hotel café team'],
  ['zero-proof-drinks', 'mixology', 1600, 1200, 'Zero-proof drinks from a mixology session'],
  ['coffee-origins-hall', 'coffee', 1200, 1600, 'Teaching coffee origins in a lodge hall'],
  ['wine-toast', 'wine', 1392, 928, 'A toast to close a wine tasting'],
  ['barista-class', 'coffee', 1526, 815, 'A barista class with their trainers'],
  ['bar-session-night', 'mixology', 1600, 1200, 'A bar session at a rooftop restaurant'],
  ['sparkling-talk', 'wine', 1120, 1400, 'Talking a group through a sparkling wine'],
  ['manager-briefing', 'service', 1600, 1200, 'Briefing managers before the training starts'],
  ['coffee-meeting-room', 'coffee', 1600, 1200, 'Brewing for a coffee session in a hotel meeting room'],
  ['wine-presenting', 'wine', 1392, 928, 'Presenting a white wine to the table'],
  ['barista-class-table', 'service', 1280, 604, 'Table set-up practice with the barista class'],
  ['wine-seminar', 'wine', 1066, 1600, 'Nosing a red at a hotel wine seminar'],
  ['hotel-cafe-siphon', 'coffee', 1600, 1200, 'The café team with their siphon brewer'],
  ['tasting-laughter', 'wine', 1392, 928, 'Laughter during a tasting session'],
  ['wine-showcase-group', 'wine', 1368, 912, 'Trainees at a South African wine showcase'],
  ['coffee-brew-chart', 'coffee', 1600, 1200, 'Comparing brews against the chart'],
  ['wine-toast-close', 'wine', 1392, 928, 'Glasses up at the end of the evening'],
];
// Short loops in src/media, each with a poster frame of the same name
export const FILMS = [
  ['coffee-session', 'A coffee session in a hotel meeting room', true],
  ['hero-tasting', 'Trainees at a wine tasting'],
  ['hero-sparkling', 'Sparkling wines on ice'],
  ['hero-glasses', 'Glasses set for a tasting'],
  ['serve-flight', 'Serving a flight of whites'],
];
