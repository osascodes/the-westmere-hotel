export const HOTEL = {
  name: "THE WESTMERE",
  tagline: "A More Refined Stay.",
  established: "Est. 2019",
  address: ["18 Ojemai Street", "Victoria Island", "Lagos, Nigeria"],
  phone: "+234 (0) 1 448 0192",
  phoneHref: "tel:+23414480192",
  whatsapp: "+234 800 000 0000",
  whatsappHref: "https://wa.me/2348000000000",
  email: "stay@thewestmere.example",
  reservations: "reservations@thewestmere.example",
  events: "events@thewestmere.example",
  dining: "itan@thewestmere.example",
  checkIn: "15:00",
  checkOut: "12:00",
  airport: "Murtala Muhammed International Airport — 17 km, approx. 35 minutes",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/dining", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
  { href: "/wellness", label: "Wellness" },
  { href: "/meetings-events", label: "Meetings & Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export type Room = {
  slug: string;
  name: string;
  figure: string;
  tagline: string;
  description: string;
  price: number;
  size: string;
  guests: string;
  bed: string;
  floor: string;
  amenities: string[];
  images: { src: string; alt: string }[];
};

export const ROOMS: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    figure: "01",
    tagline: "Quiet proportion, generous light.",
    description:
      "The Deluxe Room is the hotel at its most essential: a king bed dressed in ivory linen, a smoked oak headboard wall, and a window that runs the full width of the room. Morning light arrives sideways across travertine floors; by evening the brass reading sconces take over. A writing desk sits where the light is best, and the marble bath is finished with a rain shower and a deep soaking tub.",
    price: 185000,
    size: "32 m²",
    guests: "2 guests",
    bed: "One king bed or two twin beds",
    floor: "Floors 3–6",
    amenities: [
      "Rain shower and deep soaking tub",
      "55-inch smart television",
      "Nespresso machine and tea service",
      "Blackout drapes with sheer layer",
      "High-speed wireless internet",
      "In-room electronic safe",
      "24-hour in-room dining",
      "Writing desk with brass task lamp",
      "Yoga mat and workout kit on request",
    ],
    images: [
      { src: "/images/room-deluxe.jpg", alt: "Deluxe Room with king bed, smoked oak headboard and evening light" },
      { src: "/images/bath.jpg", alt: "Marble bath with freestanding tub and brushed brass fixtures" },
      { src: "/images/lobby.jpg", alt: "Lobby lounge with ivory linen seating and brass floor lamps" },
    ],
  },
  {
    slug: "executive-room",
    name: "Executive Room",
    figure: "02",
    tagline: "A working room with a view.",
    description:
      "Built for guests whose day does not end at check-in. The Executive Room adds a dedicated work zone — a walnut desk, a proper chair, a task lamp and a second power wall — alongside the full comforts of the Deluxe Room. Guests on these floors also hold a key to the Executive Lounge, where breakfast is served quietly and the afternoon tea runs until six.",
    price: 245000,
    size: "38 m²",
    guests: "2 guests",
    bed: "One king bed",
    floor: "Floors 7–8",
    amenities: [
      "Executive Lounge access with daily breakfast",
      "Walnut writing desk and ergonomic chair",
      "Complimentary pressing, two garments daily",
      "Rain shower and deep soaking tub",
      "55-inch smart television",
      "Nespresso machine and tea service",
      "High-speed wireless internet",
      "Evening canapés in the lounge, 17:30–19:30",
      "Priority late checkout until 14:00",
    ],
    images: [
      { src: "/images/room-executive.jpg", alt: "Executive Room work zone with walnut desk and brass task lamp" },
      { src: "/images/bath.jpg", alt: "Marble bathroom with soaking tub and brass fittings" },
      { src: "/images/lobby.jpg", alt: "Executive Lounge seating in the hotel lobby" },
    ],
  },
  {
    slug: "junior-suite",
    name: "Junior Suite",
    figure: "03",
    tagline: "One room, three moods.",
    description:
      "A single generous volume divided by a slatted oak screen: sleeping, sitting and dressing each hold their own corner. The Junior Suite keeps a full sofa by the window, a marble dining table for two, and a bath set into honed travertine. It is the suite guests ask for when the stay is longer than a weekend and the room has to work as a small apartment.",
    price: 365000,
    size: "52 m²",
    guests: "3 guests",
    bed: "One king bed and a daybed",
    floor: "Floors 7–9",
    amenities: [
      "Separate sitting area with sofa bed",
      "Marble dining table for two",
      "Powder room off the entrance",
      "Soaking tub and rain shower",
      "65-inch smart television",
      "Nespresso machine and minibar",
      "Executive Lounge access",
      "Complimentary pressing, two garments daily",
      "Welcome amenity on arrival",
    ],
    images: [
      { src: "/images/suite-junior.jpg", alt: "Junior Suite living area with curved ivory sofa and oak screen" },
      { src: "/images/bath.jpg", alt: "Travertine bathroom in the Junior Suite" },
      { src: "/images/lobby.jpg", alt: "Hotel lobby lounge seen from the suite corridor" },
    ],
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    figure: "04",
    tagline: "A suite that keeps its own hours.",
    description:
      "Two rooms in full: a living room with a sectional sofa, a marble console and a door that closes firmly against the corridor, and a bedroom dressed for stillness. The Executive Suite is chosen by guests who host in-suite — a board meeting of four, a dinner brought up from Ìtàn, a family arriving late. Everything a working stay needs, and nothing it does not.",
    price: 520000,
    size: "68 m²",
    guests: "3 guests",
    bed: "One king bed and a sofa bed",
    floor: "Floors 9–10",
    amenities: [
      "Separate living room with dining for four",
      "Guest powder room",
      "Soaking tub, rain shower and twin basins",
      "Executive Lounge access with breakfast",
      "Complimentary airport transfer, one arrival",
      "65-inch smart television in both rooms",
      "Nespresso machine, stocked minibar",
      "Butler service on request",
      "Late checkout until 16:00",
    ],
    images: [
      { src: "/images/suite-presidential.jpg", alt: "Executive Suite living room with ivory sectional and marble table" },
      { src: "/images/bath.jpg", alt: "Suite bathroom with twin basins and brass fittings" },
      { src: "/images/room-executive.jpg", alt: "Writing desk in the Executive Suite" },
    ],
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    figure: "05",
    tagline: "The top floor, entirely yours.",
    description:
      "Occupying the south-west corner of the ninth floor, the Presidential Suite opens with a double-height living room, a dining table for eight and a private study. The bedroom is set behind a travertine wall; the bath looks out over the lagoon through a frosted slot window. A separate entrance, a pantry and a dedicated host are standard. Stays here are arranged by conversation, not by form.",
    price: 1150000,
    size: "120 m²",
    guests: "4 guests",
    bed: "One king bed, separate living room",
    floor: "Floor 9, corner",
    amenities: [
      "Double-height living room and dining for eight",
      "Private study with separate entrance",
      "Lagoon-facing bath and dressing room",
      "Dedicated host and butler service",
      "Return airport transfer by chauffeur",
      "Executive Lounge access for all guests",
      "In-suite dining from Ìtàn, any hour",
      "Pantry with bespoke stocking before arrival",
      "Complimentary pressing and laundry, daily",
    ],
    // Bedroom plate sourced from Pexels (jack zhang) under the free-to-use Pexels licence.
    images: [
      { src: "/images/suite-presidential-bedroom.jpg", alt: "Presidential Suite penthouse bedroom with dark timber beams and ivory linen" },
      { src: "/images/terrace.jpg", alt: "Private terrace set for an evening reception at dusk" },
      { src: "/images/bath.jpg", alt: "Lagoon-facing bath with freestanding stone tub" },
    ],
  },
];

export const getRoom = (slug: string) => ROOMS.find((room) => room.slug === slug);

export type Offer = {
  slug: string;
  name: string;
  figure: string;
  description: string;
  price: string;
  unit: string;
  inclusions: string[];
  image: { src: string; alt: string };
};

export const OFFERS: Offer[] = [
  {
    slug: "weekend-escape",
    name: "Weekend Escape",
    figure: "01",
    description:
      "Two nights in a Deluxe Room, arriving Friday afternoon and leaving only when you decide to. Breakfast is served until eleven, dinner is held at Ìtàn on the first evening, and checkout stretches to 16:00 on Sunday.",
    price: "From ₦445,000",
    unit: "two nights, two guests",
    inclusions: [
      "Two nights in a Deluxe Room",
      "Breakfast for two each morning",
      "Three-course dinner at Ìtàn on the first evening",
      "Late checkout until 16:00",
    ],
    image: { src: "/images/room-deluxe.jpg", alt: "Deluxe Room prepared for a weekend arrival" },
  },
  {
    slug: "romantic-stay",
    name: "Romantic Stay",
    figure: "02",
    description:
      "A Junior Suite held for the evening, a table for two laid in-suite, and the rooftop left to the two of you after dinner. We ask for 48 hours' notice so the kitchen and the floor can prepare properly.",
    price: "From ₦520,000",
    unit: "one night, two guests",
    inclusions: [
      "One night in a Junior Suite",
      "Chilled sparkling wine on arrival",
      "In-suite dinner for two from Ìtàn",
      "Breakfast served in-suite",
      "Late checkout until 16:00",
    ],
    image: { src: "/images/suite-junior.jpg", alt: "Junior Suite arranged for a romantic evening" },
  },
  {
    slug: "executive-stay",
    name: "Executive Stay",
    figure: "03",
    description:
      "Three nights on the executive floors for guests who travel to work. Airport transfers both ways, a desk that is properly equipped, and the lounge open from early morning until late.",
    price: "From ₦765,000",
    unit: "three nights, one guest",
    inclusions: [
      "Three nights in an Executive Room",
      "Return chauffeured airport transfers",
      "Executive Lounge access throughout",
      "Daily pressing of two garments",
      "Priority late checkout until 14:00",
    ],
    image: { src: "/images/room-executive.jpg", alt: "Executive Room desk prepared for a working stay" },
  },
  {
    slug: "itan-dining-experience",
    name: "Ìtàn Dining Experience",
    figure: "04",
    description:
      "The tasting menu for two at Ìtàn, paired glass by glass, with a car home afterwards. Reserved tables are held until 21:15 and the menu changes with the market each fortnight.",
    price: "From ₦98,000",
    unit: "dinner for two",
    inclusions: [
      "Seven-course tasting menu for two",
      "Non-alcoholic pairing for each course",
      "Reserved window table",
      "Chauffeured return within Victoria Island",
    ],
    image: { src: "/images/dining.jpg", alt: "Ìtàn restaurant dining room set for evening service" },
  },
];

export const MENU = [
  {
    section: "Small Plates",
    note: "Served from 12:30 and through the evening",
    dishes: [
      { name: "Suya-spiced beef tenderloin", detail: "Groundnut crust, red onion, lime", price: 28500 },
      { name: "Peppered prawns in palm butter", detail: "Scotch bonnet, cassava crisp", price: 24000 },
      { name: "Egusi-crisp chicken wings", detail: "Melon seed, smoked honey, chives", price: 14500 },
      { name: "Plantain chips", detail: "Scotch bonnet salt, avocado mousse", price: 6500 },
    ],
  },
  {
    section: "From the Fire",
    note: "Charcoal grill, open kitchen",
    dishes: [
      { name: "Egusi-crusted sea bass", detail: "Braised spinach, palm oil emulsion", price: 32000 },
      { name: "Charcoal-grilled asun lamb", detail: "Peppered shoulder, onion relish", price: 34500 },
      { name: "Grilled tiger prawns", detail: "Garlic butter, burnt lemon", price: 38000 },
      { name: "Smoked jollof arancini", detail: "Tomato reduction, aged parmesan", price: 16000 },
    ],
  },
  {
    section: "Slow Pots",
    note: "Cooked from the morning, limited daily",
    dishes: [
      { name: "Pounded yam and ogbono", detail: "Smoked catfish, garden egg", price: 18500 },
      { name: "Ayamase short rib", detail: "Twelve-hour braise, ofada rice", price: 29500 },
      { name: "Efo riro and smoked catfish", detail: "Spinach, iru, scotch bonnet", price: 22000 },
      { name: "Ofada rice and ayamase", detail: "Assorted pepper sauce, boiled egg", price: 21000 },
    ],
  },
  {
    section: "Sweet",
    note: "Pastry counter baked daily",
    dishes: [
      { name: "Chin chin bread pudding", detail: "Warm milk custard, nutmeg", price: 9500 },
      { name: "Zobo-poached pineapple", detail: "Hibiscus, vanilla ice cream", price: 8500 },
      { name: "Dark chocolate and palm nut tart", detail: "Sea salt, crème fraîche", price: 11000 },
    ],
  },
];

export const HOURS = [
  { service: "Breakfast", time: "06:30 – 10:30", days: "Daily" },
  { service: "Lunch", time: "12:30 – 15:00", days: "Monday – Saturday" },
  { service: "Afternoon tea", time: "15:00 – 17:30", days: "Daily, The Library" },
  { service: "Dinner", time: "18:30 – 23:00", days: "Daily" },
  { service: "Sunday brunch", time: "12:00 – 15:30", days: "Sundays" },
];

export type Venue = {
  name: string;
  figure: string;
  size: string;
  theatre: string;
  boardroom: string;
  reception: string;
  note: string;
};

export const VENUES: Venue[] = [
  {
    name: "The Atrium",
    figure: "01",
    size: "320 m²",
    theatre: "120",
    boardroom: "60",
    reception: "150",
    note: "Double-height hall with north light, a fixed stage and full blackout.",
  },
  {
    name: "The Coral Room",
    figure: "02",
    size: "140 m²",
    theatre: "60",
    boardroom: "30",
    reception: "70",
    note: "Daylight meeting room with a 98-inch display and acoustic panelling.",
  },
  {
    name: "The Library",
    figure: "03",
    size: "60 m²",
    theatre: "20",
    boardroom: "16",
    reception: "24",
    note: "Quiet room for board sessions, sealed from the corridor.",
  },
  {
    name: "The Terrace",
    figure: "04",
    size: "210 m²",
    theatre: "—",
    boardroom: "40",
    reception: "80",
    note: "Open-air deck on level nine, best from 17:00 onwards.",
  },
  {
    name: "Ìtàn Private Dining",
    figure: "05",
    size: "45 m²",
    theatre: "—",
    boardroom: "18",
    reception: "24",
    note: "Chef's table with a dedicated pass and sommelier service.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We arrived after midnight with two tired children and were shown to our rooms before the luggage had even come off the car. Nothing was rushed, nothing was explained twice.",
    name: "Adaeze Okonkwo",
    role: "Managing Partner, Ikoyi",
  },
  {
    quote:
      "I keep a flat in three cities for work. The Westmere is the only one where I stop thinking about the hotel entirely and start thinking about the meeting.",
    name: "Tomas Lindqvist",
    role: "Regional Director, Copenhagen",
  },
  {
    quote:
      "The kitchen sent up pounded yam at 23:40 without a note of surprise. That, and a bath the size of my first flat, is the whole review.",
    name: "Folake Adeyemi",
    role: "Chief of Staff, Lagos",
  },
  {
    quote:
      "Architecturally it is the most restrained hotel in Lagos, and somehow the warmest. The light in the lobby at six in the evening is worth the trip alone.",
    name: "Priya Raman",
    role: "Creative Director, London",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: "Architecture" | "Rooms" | "Dining" | "Wellness" | "Experiences";
  figure: string;
  span?: "wide" | "tall" | "normal";
};

export const GALLERY: GalleryItem[] = [
  { src: "/images/hero-facade.jpg", alt: "Arrival facade at dusk with bronze fins and lit canopy", caption: "Arrival court, blue hour", category: "Architecture", figure: "01", span: "wide" },
  { src: "/images/lobby.jpg", alt: "Lobby lounge with smoked oak and ivory linen seating", caption: "The lobby lounge", category: "Architecture", figure: "02" },
  { src: "/images/terrace.jpg", alt: "Rooftop terrace set for an evening reception", caption: "Level nine, before service", category: "Architecture", figure: "03", span: "wide" },
  { src: "/images/room-deluxe.jpg", alt: "Deluxe Room in evening light", caption: "Deluxe Room, floor four", category: "Rooms", figure: "04" },
  { src: "/images/suite-presidential.jpg", alt: "Presidential Suite living room", caption: "Presidential Suite, corner", category: "Rooms", figure: "05", span: "wide" },
  { src: "/images/bath.jpg", alt: "Stone bathtub with brass fittings", caption: "Travertine bath", category: "Rooms", figure: "06" },
  { src: "/images/dining.jpg", alt: "Ìtàn dining room at night", caption: "Ìtàn, evening service", category: "Dining", figure: "07", span: "wide" },
  { src: "/images/suite-junior.jpg", alt: "Junior Suite sitting area", caption: "Junior Suite, screen wall", category: "Rooms", figure: "08" },
  { src: "/images/pool.jpg", alt: "Rooftop swimming pool at golden hour", caption: "The pool at golden hour", category: "Wellness", figure: "09", span: "wide" },
  { src: "/images/room-executive.jpg", alt: "Executive Room desk and lounge chair", caption: "Executive Room, working corner", category: "Rooms", figure: "10" },
  { src: "/images/terrace.jpg", alt: "Terrace dining under filament lights", caption: "Private dinner, the terrace", category: "Dining", figure: "11" },
  { src: "/images/lobby.jpg", alt: "Brass floor lamps in the lounge", caption: "Light study, lobby", category: "Experiences", figure: "12" },
  { src: "/images/pool.jpg", alt: "Loungers beside the rooftop pool", caption: "Poolside, level nine", category: "Wellness", figure: "13" },
  { src: "/images/hero-facade.jpg", alt: "Facade detail with bronze fins", caption: "Facade detail, west elevation", category: "Architecture", figure: "14" },
  { src: "/images/bath.jpg", alt: "Spa treatment room detail", caption: "The Bathhouse", category: "Wellness", figure: "15" },
  { src: "/images/dining.jpg", alt: "Chef's pass at Ìtàn", caption: "The pass", category: "Dining", figure: "16" },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Architecture",
  "Rooms",
  "Dining",
  "Wellness",
  "Experiences",
] as const;

export const naira = (value: number) => `₦${value.toLocaleString("en-NG")}`;
