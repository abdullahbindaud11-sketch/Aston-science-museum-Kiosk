/* Aston Science Museum kiosk prototype: content.
   All museum content is fictitious, written for the CS3ID coursework prototype.
   Every item is data-driven so new objects, events, scientists or themes are added
   by adding a record here: the screens are templates (scalability). */

const FLOORS = {
  out: { id: 'out', short: 'Outdoor', name: 'Engineering Yard', theme: 'Engineering giants', colour: 'out',
    intro: 'Machines too big to fit indoors. Walk among a rocket, a steam hammer and a wind turbine blade, open from 10:00 until dusk.' },
  g: { id: 'g', short: 'Ground', name: 'Power & Motion', theme: 'Energy, forces and transport', colour: 'g',
    intro: 'How people learned to harness energy and set things moving, from Birmingham steam engines to electric cars.' },
  f1: { id: 'f1', short: 'Floor 1', name: 'Our Living Planet', theme: 'Earth, climate and life', colour: 'f1',
    intro: 'Fossils, volcanoes and the forces that shaped our world, and what a changing climate means for it.' },
  f2: { id: 'f2', short: 'Floor 2', name: 'Space & Beyond', theme: 'Astronomy and space flight', colour: 'f2',
    intro: 'From Midlands star-gazers to the Moon landings. Home of the Planetarium and the Discovery Lab.' }
};

/* Map areas. Coordinates are in a 1000 x 620 plan space. kind: gallery | facility | zone */
const AREAS = {
  g: [
    { id: 'power', kind: 'gallery', name: 'Power & Motion gallery', pts: '330,60 760,60 760,360 330,360', label: [545, 200],
      gallery: 'power', blurb: 'Steam engines, bicycles and electric motors. 4 highlight objects.' },
    { id: 'cafe', kind: 'facility', name: 'Particle Café', pts: '780,60 960,60 960,300 780,300', label: [870, 180], facility: 'cafe' },
    { id: 'shop', kind: 'facility', name: 'The Lab Shop', pts: '780,320 960,320 960,560 780,560', label: [870, 440], facility: 'shop' },
    { id: 'welcome', kind: 'zone', name: 'Welcome Desk & tickets', pts: '330,380 600,380 600,560 330,560', label: [465, 470],
      blurb: 'Buy tickets for shows and workshops, borrow a wheelchair or sensory backpack, and ask our team anything.' },
    { id: 'learnzone', kind: 'zone', name: 'Little Scientists (under 5s)', pts: '40,60 310,60 310,330 40,330', label: [175, 195],
      blurb: 'A soft-play science zone for under 5s with water, light and building tables. Parents and carers must stay with children.' },
    { id: 'cloak', kind: 'zone', name: 'Cloakroom & lockers', pts: '40,350 310,350 310,560 40,560', label: [175, 455],
      blurb: 'Free coat storage and £1 refundable lockers. Pushchair parking is next to the lifts.' },
    { id: 'lifts', kind: 'zone', name: 'Lifts, stairs & toilets', pts: '620,380 760,380 760,560 620,560', label: [690, 470],
      blurb: 'Two lifts serve every floor and the Engineering Yard. Accessible toilets are beside the lifts on every floor.' }
  ],
  out: [
    { id: 'yard', kind: 'gallery', name: 'Engineering Yard', pts: '60,60 640,60 640,420 60,420', label: [350, 240],
      gallery: 'yard', blurb: 'A rocket, a steam hammer and a 45 metre turbine blade. 4 highlight objects.' },
    { id: 'garden', kind: 'zone', name: 'Science Garden', pts: '660,60 960,60 960,300 660,300', label: [810, 180],
      blurb: 'A planted garden of medicinal and record-breaking plants, with picnic benches and a sundial you can read.' },
    { id: 'kiosk', kind: 'facility', name: 'Yard Kiosk (snacks)', pts: '660,320 960,320 960,420 660,420', label: [810, 370], facility: 'kiosk' },
    { id: 'play', kind: 'zone', name: 'Forces Playground', pts: '60,440 640,440 640,580 60,580', label: [350, 510],
      blurb: 'Giant levers, pulleys and a whispering dish. Suitable for ages 3 to 11, supervised by an adult.' },
    { id: 'door', kind: 'zone', name: 'Way in from Ground floor', pts: '660,440 960,440 960,580 660,580', label: [810, 510],
      blurb: 'Step-free doors link the yard to the Power & Motion gallery. Lifts are just inside.' }
  ],
  f1: [
    { id: 'planet', kind: 'zone', name: 'Our Living Planet gallery', pts: '60,60 640,60 640,420 60,420', label: [350, 240],
      blurb: 'Fossils, a working seismograph, an earthquake simulator and the climate story told through ice cores.' },
    { id: 'fossil', kind: 'zone', name: 'Fossil Hall', pts: '660,60 960,60 960,330 660,330', label: [810, 195],
      blurb: 'Ichthyosaurs and ammonites from the Jurassic coast, including a 4 metre sea reptile.' },
    { id: 'quiet', kind: 'zone', name: 'Quiet Room', pts: '660,350 960,350 960,580 660,580', label: [810, 465],
      blurb: 'A calm, low-light room for anyone who needs a break from the noise. Free to use at any time.' },
    { id: 'lifts1', kind: 'zone', name: 'Lifts, stairs & toilets', pts: '60,440 640,440 640,580 60,580', label: [350, 510],
      blurb: 'Accessible toilets and baby change are next to the lifts.' }
  ],
  f2: [
    { id: 'space', kind: 'zone', name: 'Space & Beyond gallery', pts: '60,60 560,60 560,420 60,420', label: [310, 240],
      blurb: 'Meteorites you can touch, a Moon rock and a full-size Mars rover model.' },
    { id: 'planetarium', kind: 'zone', name: 'Planetarium', pts: '580,60 960,60 960,330 580,330', label: [770, 195],
      blurb: 'A 120 seat dome theatre. Shows every hour; see What’s On for times and tickets.' },
    { id: 'lab', kind: 'zone', name: 'Discovery Lab', pts: '580,350 960,350 960,580 580,580', label: [770, 465],
      blurb: 'Hands-on workshops with real lab equipment, led by our science explainers.' },
    { id: 'lifts2', kind: 'zone', name: 'Lifts, stairs & toilets', pts: '60,440 560,440 560,580 60,580', label: [310, 510],
      blurb: 'Accessible toilets are next to the lifts.' }
  ]
};
/* Landmarks drawn on the map: where each highlight object stands, so visitors can match the plan to what they see.
   Adding an object to a gallery adds one line here. */
const MARKS = {
  g: [{ obj: 'ring', x: 395, y: 110, ico: 'bolt', l: 'Faraday ring' }, { obj: 'pennyfarthing', x: 685, y: 110, ico: 'bike', l: 'Penny-farthing' },
      { obj: 'engine', x: 430, y: 290, ico: 'cog', l: 'Beam engine' }, { obj: 'motor', x: 680, y: 290, ico: 'bolt', l: 'Electric motor' }],
  out: [{ obj: 'blackarrow', x: 160, y: 120, ico: 'rocket', l: 'Black Arrow' }, { obj: 'weather', x: 560, y: 120, ico: 'rain', l: 'Weather station' },
        { obj: 'hammer', x: 175, y: 340, ico: 'hammer', l: 'Steam hammer' }, { obj: 'blade', x: 540, y: 340, ico: 'fan', l: 'Turbine blade' }]
};
/* Quick-find buttons above each floor plan (added after usability testing: a visitor hesitated when looking for the café) */
const QUICK = {
  g: [['cafe', 'Café', 'cup'], ['shop', 'Shop', 'bag'], ['lifts', 'Toilets & lifts', 'wc']],
  out: [['kiosk', 'Snacks', 'cup'], ['play', 'Playground', 'users']],
  f1: [['lifts1', 'Toilets & lifts', 'wc'], ['quiet', 'Quiet Room', 'moon']],
  f2: [['lifts2', 'Toilets & lifts', 'wc'], ['planetarium', 'Planetarium', 'clock']]
};
/* Where a visitor arrives on each floor (start of drawn routes) */
const ARRIVE = { f1: { area: 'lifts1', l: 'Lift' }, f2: { area: 'lifts2', l: 'Lift' }, out: { area: 'door', l: 'Way in', below: true } };

const KIOSK = { floor: 'g', x: 400, y: 585, name: 'Welcome Desk kiosk' };

const FACILITIES = {
  cafe: { name: 'Particle Café', floor: 'g', hours: '10:00 to 16:30', open: true,
    lines: ['Hot food until 14:30, then sandwiches, cakes and drinks', 'Children’s lunch box: £5.50', 'Vegetarian, vegan and gluten-free options marked on the menu', 'Bring your own lunch? Use the picnic tables in the Science Garden'],
    access: 'Step-free, high chairs available, quiet tables at the back' },
  shop: { name: 'The Lab Shop', floor: 'g', hours: '10:00 to 17:00', open: true,
    lines: ['Science kits, books and space toys for every age', 'Every purchase supports the museum’s learning work', 'Members get 10% off'],
    access: 'Step-free, wide aisles, lowered counter' },
  kiosk: { name: 'Yard Kiosk', floor: 'out', hours: '11:00 to 15:30 (weather permitting)', open: true,
    lines: ['Ice cream, hot drinks and snacks', 'Covered seating for 30 people'],
    access: 'Step-free from the Ground floor doors' }
};

/* Gallery objects. Illustrations are drawn in app.js (ILLUS). */
const GALLERIES = {
  power: { floor: 'g', name: 'Power & Motion gallery', objects: ['engine', 'ring', 'pennyfarthing', 'motor'] },
  yard: { floor: 'out', name: 'Engineering Yard', objects: ['blackarrow', 'hammer', 'blade', 'weather'] }
};
const OBJECTS = {
  engine: { name: 'Boulton & Watt beam engine', date: '1788', ill: 'engine', spot: 'Centre of the gallery',
    facts: [['Made in', 'Soho Foundry, Birmingham'], ['Height', '10 metres'], ['Power', 'About 20 horsepower'], ['Still runs?', 'Yes, on the first Sunday of each month']],
    story: ['This engine pumped water up a canal lock near Birmingham for over 100 years. James Watt’s idea of a separate condenser meant it burned a quarter of the coal of older engines.',
      'Matthew Boulton’s factory turned Watt’s idea into a business. Their engines powered mills and mines across the world and helped start the Industrial Revolution.'],
    look: 'Look for the governor: two spinning balls that rise as the engine speeds up and close the steam valve. It was one of the first automatic control systems.',
    scientist: 'watt', theme: 'forces' },
  ring: { name: 'Faraday’s induction ring (replica)', date: '1831', ill: 'ring', spot: 'Electricity bay, left wall',
    facts: [['Original', 'Royal Institution, London'], ['Size', '15 centimetres across'], ['Discovery', 'Electromagnetic induction'], ['Used today in', 'Every power station and phone charger']],
    story: ['Michael Faraday wrapped two coils of wire around an iron ring. When he switched on the current in one coil, a needle twitched on the other. Electricity had jumped across without the wires touching.',
      'This effect, called induction, is how generators make almost all the electricity we use, and how wireless chargers work.'],
    look: 'Press the button on the stand to send a pulse through the coil and watch the compass needle move.',
    scientist: 'faraday', theme: 'forces' },
  pennyfarthing: { name: 'Penny-farthing bicycle', date: '1880', ill: 'pf', spot: 'Transport bay, near the café',
    facts: [['Front wheel', '1.5 metres tall'], ['Top speed', 'About 25 km/h'], ['Weight', '22 kg'], ['Brakes', 'A small spoon brake on the front tyre']],
    story: ['With no gears, the only way to go faster was a bigger front wheel, because each turn of the pedals turned the wheel once.',
      'Riders sat high above the road and often flew over the handlebars. The chain-driven “safety bicycle” of 1885 soon replaced it.'],
    look: 'Compare it with the carbon racing bike next to it, which weighs just 7 kg.',
    scientist: null, theme: 'forces' },
  motor: { name: 'Electric car motor (cutaway)', date: '2021', ill: 'motor', spot: 'Future transport bay',
    facts: [['From', 'A family hatchback'], ['Power', '150 kW (200 horsepower)'], ['Efficiency', 'Over 90%'], ['Moving parts', 'About 20, compared with 2,000 in a petrol engine']],
    story: ['This motor has been sliced open so you can see the copper coils and the spinning rotor inside. It works on the same principle Faraday discovered in 1831.',
      'When the car slows down, the motor runs backwards as a generator, putting energy back into the battery.'],
    look: 'Turn the handle to spin the rotor and light up the dashboard display.',
    scientist: 'faraday', theme: 'forces' },
  blackarrow: { name: 'Black Arrow rocket (full-size replica)', date: '1971', ill: 'rocket', spot: 'North end of the Yard',
    facts: [['Height', '13 metres'], ['Stages', '3'], ['Achievement', 'Launched Britain’s Prospero satellite'], ['Launch site', 'Woomera, Australia']],
    story: ['Black Arrow is the only British rocket ever to put a satellite into orbit. On 28 October 1971 it carried Prospero into space, where the satellite is still circling Earth today.',
      'The programme was cancelled just before that launch. The engineers launched anyway and made history.'],
    look: 'Stand on the marked spot and look up: the rocket is as tall as four double-decker buses stacked.',
    scientist: null, theme: 'forces' },
  hammer: { name: 'Nasmyth steam hammer', date: '1856', ill: 'hammer', spot: 'Centre of the Yard',
    facts: [['Weight of hammer', '5 tonnes'], ['Inventor', 'James Nasmyth'], ['Used for', 'Forging ship and train parts'], ['Gentle trick', 'Could crack an egg in a glass without breaking the glass']],
    story: ['Before the steam hammer, the biggest pieces of iron could not be shaped. Nasmyth used steam to lift a giant hammer and let gravity bring it down, controlled to the millimetre.',
      'It made possible the huge paddle shafts and anchors of Victorian ships.'],
    look: 'Every day at 14:00 our team raises the hammer under steam. Check What’s On.',
    scientist: 'nasmyth', theme: 'forces' },
  blade: { name: 'Wind turbine blade', date: '2015', ill: 'blade', spot: 'Along the east fence',
    facts: [['Length', '45 metres'], ['Weight', '9 tonnes'], ['Made from', 'Glass fibre and balsa wood'], ['One turbine powers', 'About 1,500 homes']],
    story: ['This blade spent seven years turning off the coast of North Wales before it was replaced by a larger one.',
      'It is shaped like an aircraft wing. Air flowing over the curve creates lift, which turns the rotor and a generator inside the tower.'],
    look: 'Walk the full length of the blade. It takes about 60 steps.',
    scientist: 'faraday', theme: 'planet' },
  weather: { name: 'Victorian weather station', date: '1893', ill: 'weather', spot: 'Beside the Science Garden',
    facts: [['Records kept', 'Every day since 1893'], ['Measures', 'Rain, temperature, wind, sunshine'], ['Run by', 'Museum volunteers'], ['Hottest day on record', '19 July 2022']],
    story: ['Volunteers have read these instruments every morning for over 130 years. The records are now used by climate scientists to see how Birmingham’s weather is changing.',
      'The glass ball on the sunshine recorder focuses the Sun and burns a line on a card, recording every sunny hour.'],
    look: 'Read today’s measurements on the chalkboard by the gate.',
    scientist: null, theme: 'planet' }
};

const SCIENTISTS = {
  watt: { name: 'James Watt', years: '1736 to 1819', from: 'Greenock, Scotland', field: 'Engineering', em: 'engine', floor: 'g',
    one: 'Made steam engines efficient enough to power the world’s factories.',
    quote: 'I can think of nothing else but this machine.',
    story: ['Watt was a scientific instrument maker in Glasgow when he was asked to repair a model steam engine. He noticed it wasted most of its heat.',
      'His fix, a separate condenser, made engines four times more efficient. He moved to Birmingham to build engines with Matthew Boulton.',
      'The unit of power, the watt, is named after him. You see it on every light bulb.'],
    inspire: 'Watt suffered from headaches and self-doubt all his life, but kept improving his ideas for over 40 years.',
    object: 'engine', theme: 'forces' },
  faraday: { name: 'Michael Faraday', years: '1791 to 1867', from: 'London, England', field: 'Physics and chemistry', em: 'ring', floor: 'g',
    one: 'Discovered how to turn movement into electricity.',
    quote: 'Nothing is too wonderful to be true, if it be consistent with the laws of nature.',
    story: ['Faraday left school at 13 to work for a bookbinder. He read the science books he was binding and went to public lectures.',
      'He wrote up his notes from one lecture and sent them to the speaker, Humphry Davy, who gave him a job as his assistant.',
      'He went on to discover electromagnetic induction and invented the first electric motor and generator.'],
    inspire: 'He started the Royal Institution Christmas Lectures for young people, which still run today.',
    object: 'ring', theme: 'forces' },
  anning: { name: 'Mary Anning', years: '1799 to 1847', from: 'Lyme Regis, England', field: 'Palaeontology', em: 'ammonite', floor: 'f1',
    one: 'Found the fossils that proved animals can become extinct.',
    quote: null,
    story: ['Anning searched the cliffs of the Dorset coast for fossils to sell to tourists, often after dangerous landslides.',
      'At 12, with her brother, she uncovered the first complete ichthyosaur skeleton ever found. She later found the first plesiosaur.',
      'Scientists of her time rarely credited her because she was a working-class woman, but her finds changed how we understand the history of life.'],
    inspire: 'She taught herself geology and anatomy, and many experts came to her to learn.',
    object: null, theme: 'planet' },
  johnson: { name: 'Katherine Johnson', years: '1918 to 2020', from: 'West Virginia, USA', field: 'Mathematics', em: 'orbit', floor: 'f2',
    one: 'Calculated the flight paths that took astronauts to the Moon and home again.',
    quote: 'Like what you do, and then you will do your best.',
    story: ['Johnson started high school at 10 and graduated from university at 18.',
      'At NASA she checked the computer’s orbit calculations by hand. Astronaut John Glenn refused to fly until she had confirmed the numbers.',
      'Her maths was vital to Apollo 11’s Moon landing in 1969. She received the Presidential Medal of Freedom in 2015.'],
    inspire: 'She worked at a time when Black women faced segregation at work, and still became one of NASA’s most trusted mathematicians.',
    object: null, theme: 'space' },
  nasmyth: { name: 'James Nasmyth', years: '1808 to 1890', from: 'Edinburgh, Scotland', field: 'Engineering and astronomy', em: 'hammer', floor: 'out',
    one: 'Invented the steam hammer, then retired to study the Moon.',
    quote: null,
    story: ['Nasmyth sketched the steam hammer in 1839 when a ship builder needed a giant paddle shaft that no forge could make.',
      'His factory near Manchester built locomotives, pumps and machine tools.',
      'At 48 he retired and spent his time on astronomy, building telescopes and plaster models of the Moon’s surface.'],
    inspire: 'He never stopped being curious, and changed careers in later life.',
    object: 'hammer', theme: 'forces' },
  franklin: { name: 'Rosalind Franklin', years: '1920 to 1958', from: 'London, England', field: 'Chemistry', em: 'helix', floor: 'f1',
    one: 'Took the X-ray photograph that revealed the shape of DNA.',
    quote: 'Science and everyday life cannot and should not be separated.',
    story: ['Franklin was an expert in X-ray crystallography, using X-rays to see the arrangement of atoms.',
      'Her “Photo 51” showed that DNA is a double helix. Others used it to build their famous model, often without crediting her.',
      'She also made major discoveries about coal and viruses before her early death at 37.'],
    inspire: 'Her careful, precise experiments gave the world one of biology’s greatest discoveries.',
    object: null, theme: 'planet' }
};

/* Events: today plus future. time in minutes since midnight. */
const EVENTS = [
  { id: 'e1', day: 0, t: 690, dur: 30, title: 'Fire and Ice science show', type: 'Show', area: 'Discovery Lab', floor: 'f2', age: 'All ages', ages: ['all'], price: 'Free', book: false, access: 'BSL interpreted',
    desc: 'Explosions, liquid nitrogen and a tablecloth trick. Our loudest show of the day. Ear defenders available at the door.' },
  { id: 'e2', day: 0, t: 720, dur: 45, title: 'Junior Rocket Workshop', type: 'Workshop', area: 'Discovery Lab', floor: 'f2', age: 'Ages 7 to 11', ages: ['child'], price: '£4', book: true, access: 'Wheelchair accessible',
    desc: 'Build and launch your own air-powered rocket, then test how fins change its flight. 16 places, adults stay with children.' },
  { id: 'e3', day: 0, t: 750, dur: 40, title: 'Tonight’s Sky', type: 'Show', area: 'Planetarium', floor: 'f2', age: 'Ages 5 and over', ages: ['child', 'teen', 'adult'], price: '£3', book: true, access: 'Relaxed seating, audio description',
    desc: 'Lie back under the dome and find the planets and constellations you can see from Birmingham tonight.' },
  { id: 'e4', day: 0, t: 780, dur: 30, title: 'Tiny Explorers: Sink or Float', type: 'Activity', area: 'Little Scientists', floor: 'g', age: 'Under 5s', ages: ['under5'], price: 'Free', book: false, access: 'Step-free',
    desc: 'Splashy, sensory science for under 5s and their grown-ups. Waterproof aprons provided.' },
  { id: 'e5', day: 0, t: 840, dur: 15, title: 'Steam Hammer Live', type: 'Demonstration', area: 'Engineering Yard', floor: 'out', age: 'All ages', ages: ['all'], price: 'Free', book: false, access: 'Viewing platform with ramp',
    desc: 'Watch the 5 tonne hammer rise under steam and come down to crack an egg. Weather permitting.' },
  { id: 'e6', day: 0, t: 900, dur: 45, title: 'Meet a Researcher: Living with Volcanoes', type: 'Talk', area: 'Our Living Planet', floor: 'f1', age: 'Ages 12 and over', ages: ['teen', 'adult'], price: 'Free', book: false, access: 'Hearing loop, seated',
    desc: 'Dr Priya Shah from our research centre shares her fieldwork on Mount Etna and answers your questions.' },
  { id: 'e7', day: 0, t: 960, dur: 30, title: 'Last Planetarium Show: Journey to Mars', type: 'Show', area: 'Planetarium', floor: 'f2', age: 'Ages 5 and over', ages: ['child', 'teen', 'adult'], price: '£3', book: true, access: 'Audio description',
    desc: 'Fly over Olympus Mons and land with a rover in the dust of Jezero Crater.' },
  { id: 'e8', day: 1, t: 660, dur: 60, title: 'Code a Robot', type: 'Workshop', area: 'Discovery Lab', floor: 'f2', age: 'Ages 8 to 14', ages: ['child', 'teen'], price: '£5', book: true, access: 'Wheelchair accessible',
    desc: 'Program a small robot to escape a maze using simple block code.' },
  { id: 'e9', day: 3, t: 1110, dur: 120, title: 'Science Lates: Light', type: 'Evening event', area: 'Whole museum', floor: 'g', age: 'Adults (18+)', ages: ['adult'], price: '£12', book: true, access: 'Step-free throughout',
    desc: 'Galleries after dark with laser art, talks and a bar. Last entry 20:00.' },
  { id: 'e10', day: 6, t: 600, dur: 360, title: 'Fossil Roadshow', type: 'Drop-in', area: 'Fossil Hall', floor: 'f1', age: 'All ages', ages: ['all'], price: 'Free', book: false, access: 'Step-free',
    desc: 'Bring your fossil finds for our experts to identify. Drop in any time.' },
  { id: 'e11', day: 13, t: 630, dur: 300, title: 'Winter Space Festival', type: 'Festival', area: 'Floor 2 and Yard', floor: 'f2', age: 'All ages', ages: ['all'], price: 'Free', book: false, access: 'Relaxed hour 10:30 to 11:30',
    desc: 'Three days of rocket launches, stargazing and a visit from a real astronaut.' }
];

const HOURS = [['Monday', 'Closed', 'Open on bank holidays'], ['Tuesday', '10:00 to 17:00'], ['Wednesday', '10:00 to 17:00'], ['Thursday', '10:00 to 21:00', 'Science Lates from 18:30'], ['Friday', '10:00 to 17:00'], ['Saturday', '10:00 to 17:00'], ['Sunday', '10:00 to 17:00']];

const TIMELINE = [
  { y: 1926, t: 'A museum is born', d: 'Local engineers open the Midlands Museum of Industry in the empty Aston brass works, with 40 machines donated by Birmingham factories.', em: 'engine' },
  { y: 1941, t: 'Collections go underground', d: 'During the Second World War the most precious objects are moved to a Welsh slate mine for safe keeping. The building becomes a first-aid post.', em: 'shield' },
  { y: 1953, t: 'A new name for a new age', d: 'Renamed Aston Science Museum, with new galleries about electricity, flight and the atom.', em: 'atom' },
  { y: 1969, t: 'The Planetarium opens', d: 'Opened in the same week as the Apollo 11 Moon landing. Over 4 million people have since visited the dome.', em: 'orbit' },
  { y: 1986, t: 'Hands on, minds on', d: 'The Discovery Lab opens, one of the first hands-on science centres in the UK.', em: 'flask' },
  { y: 1998, t: 'The Engineering Yard', d: 'The outdoor yard opens, with the Nasmyth steam hammer as its first giant.', em: 'hammer' },
  { y: 2012, t: 'A greener building', d: 'Solar panels and a ground-source heat pump cut the museum’s energy use by 40%. Our Living Planet gallery opens.', em: 'leaf' },
  { y: 2019, t: 'Research centre', d: 'The museum becomes a research partner of local universities, with labs for climate and materials science.', em: 'flask' },
  { y: 2026, t: 'One hundred years', d: 'Our centenary year: free entry continues, and these interactive guides are installed across the museum.', em: 'star' }
];

/* Further learning themes */
const THEMES = {
  forces: { name: 'Forces & Motion', colour: 'g', ready: true, em: 'coaster', floor: 'g',
    intro: 'Why do things speed up, slow down and fall? Find out with a rollercoaster you design.',
    big: {
      simple: ['A force is a push or a pull. Forces make things start moving, stop, speed up, slow down or change direction.', 'Things at the top of a hill have stored energy. When they roll down, that energy turns into movement energy. The higher the hill, the faster they go!'],
      deep: ['Newton’s second law says force equals mass times acceleration (F = ma). Gravity pulls on every object with a force we call weight.', 'At the top of a hill a cart has gravitational potential energy (mgh). As it falls, this converts to kinetic energy (½mv²). Without friction, speed at the bottom depends only on the height: v = √(2gh).']
    },
    quiz: [
      { q: 'A rollercoaster cart starts higher up. What happens at the bottom?', a: ['It goes faster', 'It goes slower', 'It goes the same speed'], c: 0, why: 'More height means more stored energy to turn into movement.' },
      { q: 'Which force slows the cart down as it rolls?', a: ['Magnetism', 'Friction', 'Gravity'], c: 1, why: 'Friction between the wheels and track, and air resistance, turn movement energy into heat.' },
      { q: 'Who discovered how to make electricity from movement?', a: ['Mary Anning', 'Michael Faraday', 'Katherine Johnson'], c: 1, why: 'Faraday discovered electromagnetic induction in 1831. See his ring on the Ground floor.' }
    ],
    find: ['engine', 'pennyfarthing', 'hammer'] },
  planet: { name: 'Our Living Planet', colour: 'f1', ready: true, em: 'globe', floor: 'f1',
    intro: 'Take a journey to the centre of the Earth, layer by layer.',
    big: {
      simple: ['The Earth is like a giant peach. It has a thin skin called the crust, a thick squishy middle called the mantle, and a hot metal centre called the core.', 'The crust is broken into huge pieces called plates. When they move, we get earthquakes and volcanoes.'],
      deep: ['Earth is layered by density: a rocky crust 5 to 70 km thick, a silicate mantle that flows slowly by convection, a liquid iron-nickel outer core and a solid inner core.', 'Convection in the mantle drives plate tectonics. Movement of the liquid outer core generates Earth’s magnetic field, which shields us from the solar wind.']
    },
    layers: [
      { id: 'crust', n: 'Crust', depth: '0 to 70 km', temp: 'Up to 400°C', state: 'Solid rock', fact: 'If Earth were an apple, the crust would be thinner than its skin.' },
      { id: 'mantle', n: 'Mantle', depth: '70 to 2,900 km', temp: '500 to 4,000°C', state: 'Solid rock that flows very slowly', fact: 'The mantle moves about as fast as your fingernails grow.' },
      { id: 'outer', n: 'Outer core', depth: '2,900 to 5,150 km', temp: '4,000 to 5,000°C', state: 'Liquid iron and nickel', fact: 'Swirling metal here makes the magnetic field that points your compass north.' },
      { id: 'inner', n: 'Inner core', depth: '5,150 to 6,370 km', temp: 'About 5,400°C', state: 'Solid iron and nickel', fact: 'It is as hot as the surface of the Sun, but the pressure keeps it solid.' }
    ],
    quiz: [
      { q: 'Which layer of the Earth do we live on?', a: ['The mantle', 'The crust', 'The core'], c: 1, why: 'The crust is the thin rocky outer layer.' },
      { q: 'What is the outer core made of?', a: ['Liquid metal', 'Ice', 'Solid rock'], c: 0, why: 'It is liquid iron and nickel, and its movement makes Earth’s magnetic field.' },
      { q: 'Whose fossil finds proved that animals can become extinct?', a: ['Rosalind Franklin', 'James Watt', 'Mary Anning'], c: 2, why: 'Mary Anning’s ichthyosaur and plesiosaur were unlike any living animal.' }
    ],
    find: ['weather', 'blade'] },
  space: { name: 'Space & Beyond', colour: 'f2', ready: false, em: 'orbit', floor: 'f2',
    intro: 'Plan a mission to Mars: choose your rocket, your route and your crew.',
    soon: 'This interactive mission arrives on the guide in spring 2027. Until then, catch a Planetarium show on Floor 2.' },
  light: { name: 'Light & Sound', colour: 'f2', ready: false, em: 'wave', floor: 'f2',
    intro: 'Bend light, mix colours and see what sound looks like.',
    soon: 'Coming summer 2027 with the new Light Lab gallery.' }
};

const SUPPORT = {
  give: [
    { id: 'donate', t: 'Make a donation', d: 'Entry is free for everyone. Donations keep it that way.', more: ['Tap a contactless donation point at the entrance or exit (£3)', 'Or scan the code to give online any amount', '£5 pays for a school child’s workshop', '£25 keeps the steam hammer running for a day'], qr: true },
    { id: 'member', t: 'Become a Friend', d: 'From £45 a year, or £70 for a family.', more: ['Free Planetarium shows all year', 'Members’ previews of new galleries', '10% off in the café and shop', 'Join at the Welcome Desk or online'], qr: true },
    { id: 'adopt', t: 'Adopt an object', d: 'From £30. A great gift for a science fan.', more: ['Choose an object such as the beam engine or the rocket', 'Your name on our Adopters’ Wall for a year', 'A certificate and behind-the-scenes photos'], qr: true },
    { id: 'giftaid', t: 'Gift Aid and legacies', d: 'Make your gift go 25% further.', more: ['UK taxpayers can add Gift Aid at no cost to them', 'Leaving a gift in your will funds future generations of scientists', 'Ask at the Welcome Desk for a free guide'], qr: false }
  ],
  vol: [
    { t: 'Gallery explainer', time: '1 day a month', age: '16+', d: 'Bring objects to life by chatting with visitors and running handling trolleys.' },
    { t: 'Family workshop helper', time: 'School holidays', age: '18+', d: 'Help children build, test and launch in the Discovery Lab.' },
    { t: 'Yard and garden keeper', time: 'Weekly, mornings', age: '16+', d: 'Care for the Science Garden and read the weather station.' },
    { t: 'Archive assistant', time: 'Flexible', age: '18+', d: 'Help catalogue 100 years of photographs and plans.' }
  ]
};
