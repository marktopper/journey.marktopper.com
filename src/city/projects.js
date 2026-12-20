// Short lines stay with the ride. The chapter text, dates and links live in story.js.
export const projects = {
  school: ['Roskilde', 'I was still at school when I started contributing to open source.'],
  teach: [
    'Across the desk',
    'I stayed on as an assistant teacher at Roskilde Technical School for a year.',
  ],
  debug: [
    'PHP · dd()',
    'I brought Laravel’s debugging helper to plain PHP. Print a value and stop right there.',
  ],
  devices: [
    'Mobile Detect',
    'I connected Mobile Detect to Laravel so a server could tell a phone from a tablet.',
  ],
  company: [
    'Client work',
    'I took a Laravel deployment from the first investigation to delivery for Worksome.',
  ],
  vigo: [
    'REMA 1000 · Vigo',
    'I built APIs so the shopper and the checkout could follow the same grocery order.',
  ],
  team: ['Bærnholdt', 'I led a team and mentored developers as we built projects together.'],
  voyager: ['Laravel Voyager', 'I maintained Voyager and helped developers through upgrades.'],
  hooks: [
    'Larapack Hooks',
    'I gave developers a way to update an extension independently of Voyager.',
  ],
  airport: [
    'Copenhagen Airport',
    'At Novasa I ran APIs that told passengers about flight changes and security waits.',
  ],
  puzzible: [
    'Puzzible',
    'I built the puzzle generator and the services that sent a photo from one player to another.',
  ],
  lamps: [
    'The railway',
    'I moved scenery into the build so the original ride could keep up with a thumb.',
  ],
  patches: [
    'GetPatched',
    'I’m building a backport service for teams that need a security fix before upgrading Ubuntu or Debian.',
  ],
  cases: [
    'HackerOS',
    'I’m building a game where players investigate fictional cases. Who approved the transfer?',
  ],
  exchange: [
    'SCAYLE',
    'I led full-stack development and took on responsibility for releases in production.',
  ],
  shipper: [
    'Shipper',
    'I put the plan beside the output so developers could see what a deployment would change.',
  ],
  contest: [
    'Capture IT',
    'I went from entering contests to writing challenges and hosting a competition.',
  ],
  credentials: ['Back to school', 'I earned my Laravel and PHP certifications one day apart.'],
  tests: [
    'TestParity',
    'I worked on the parser that matched individual tests to the source files they covered.',
  ],
  outcall: [
    'Outcall',
    'I built Outcall so I could approve a coding agent’s next step away from my desk.',
  ],
  eupry: [
    'Eupry',
    'I work on the backend and infrastructure behind temperature monitoring for life science teams.',
  ],
};

// A short ride to the payoff, measured in metres from the chapter entrance.
export const cues = {
  debug: ['Print value', 3.8, 'The helper prints order 42 and stops.'],
  devices: [
    'Try tablet',
    4.5,
    'The three shelves switch from one column on a phone to three columns on a tablet.',
  ],
  company: ['See deploy', 4, 'The sample Worksome deployment is complete.'],
  vigo: [
    'Follow bag',
    4.7,
    'The shopper collects bag 42. The Vigo checkout matches it to order 42.',
  ],
  team: ['Review', 4, 'The second developer has reviewed the code.'],
  voyager: ['Open gate', 5.4, 'The Voyager gate opens to welcome extensions.'],
  hooks: ['Update', 4, 'The example extension updates from version 1.0 to 1.1.'],
  airport: [
    'Check gate',
    6.25,
    'The 14:25 flight to Oslo moves from gate A4 to B8. Both boards now point right.',
  ],
  puzzible: ['Solve', 4.6, 'Three fragments join into a picture of the waterfront.'],
  patches: [
    'See fix',
    4.4,
    'The café laptop and wall display show the Debian backport going from review to fix applied.',
  ],
  exchange: ['Ship box', 4.5, 'The parcel travels along the conveyor past five shirts.'],
  shipper: ['See plan', 3.9, 'The new site moves into place and the existing database stays.'],
  contest: ['Raise flag', 4, 'A red flag rises between the two arcade machines.'],
  tests: ['One test', 3.7, 'One test covers three of ten lines. The whole suite covered eight.'],
  outcall: ['Try Outcall', 3.5, 'The example request changes from waiting to approved.'],
  eupry: [
    'See sensor',
    3.7,
    'The 4.2 degree Celsius reading now includes Lab 04 and the calibration status.',
  ],
};
