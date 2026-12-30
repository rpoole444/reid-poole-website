export type EventService = {
  slug: string;
  title: string;
  heading: string;
  short: string;
  description: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  service: "wedding" | "private" | "performance";
  serviceType: string;
  moments: {title: string; text: string}[];
  options: {title: string; description: string; href: string}[];
  questions: {question: string; answer: string}[];
};

export const eventServices: EventService[] = [
  {
    slug: "weddings",
    title: "Colorado Springs Wedding Band & Live Music",
    heading: "Wedding music with a New Orleans soul.",
    short: "Weddings & receptions",
    summary: "Cocktail-hour jazz, joyful second lines and reception music shaped around your celebration.",
    description: "Book live wedding music in Colorado Springs and across Colorado: cocktail-hour jazz, New Orleans swing, funk and joyful brass-band second lines. Get a personalized quote.",
    intro: "Make the music feel like your wedding, not a generic playlist. From an intimate cocktail-hour trio to joyful New Orleans brass, Reid Poole brings a decade-plus of New Orleans bandstand experience to Colorado celebrations.",
    image: "/images/photos/event-band.jpg",
    imageAlt: "A live ensemble performing at an event",
    service: "wedding",
    serviceType: "Live wedding music",
    moments: [
      {title: "Cocktail hour", text: "A small group can create an inviting atmosphere with swing, jazz standards and New Orleans melodies while guests mingle."},
      {title: "Reception and dancing", text: "Bring the energy up with soulful vocals, funky originals, feel-good R&B and an ensemble sized for your reception."},
      {title: "A second line", text: "A brass-band procession can connect moments in the celebration. We can discuss the route, timing, venue and outdoor or indoor setup."},
    ],
    options: [
      {title: "Reid Poole & The Night Owls", description: "Vintage swing, traditional New Orleans brass and dance music.", href: "/bands/night-owls"},
      {title: "Poole & The Gang", description: "A funky organ-led trio or a larger horn-driven band.", href: "/bands/poole-and-the-gang"},
    ],
    questions: [
      {question: "Can we book a smaller band for cocktail hour?", answer: "Yes. Tell Reid about the space and guest count and he can suggest an appropriate small ensemble, subject to musicians’ availability."},
      {question: "How much does a live wedding band cost?", answer: "Pricing depends on the lineup, length of the performance, travel, sound needs and any special requests. The pricing page offers ballpark ranges; your inquiry receives a tailored quote."},
      {question: "Can we include songs that are important to us?", answer: "Share your requests and event timeline when you inquire. Reid can discuss the repertoire and any arrangement or rehearsal needs before you book."},
    ],
  },
  {
    slug: "corporate-private-events",
    title: "Colorado Springs Corporate & Private Event Music",
    heading: "Give your event a real groove.",
    short: "Corporate & private events",
    summary: "A live groove for receptions, galas, holiday parties and the moments your guests will remember.",
    description: "Hire live music for corporate events, galas, holiday parties and private celebrations in Colorado Springs, Denver and the Front Range. Request a band quote from Reid Poole.",
    intro: "Whether guests are talking over dinner or ready to fill the dance floor, a live band can set the tone. Reid works with you on the room, audience, schedule and budget, so the music serves the occasion.",
    image: "/images/photos/blue-hour-brass.jpg",
    imageAlt: "Musicians playing live brass music",
    service: "private",
    serviceType: "Corporate and private event entertainment",
    moments: [
      {title: "Receptions and networking", text: "Consider a small swing or jazz group for a lively background that leaves room for conversation."},
      {title: "Galas and parties", text: "A larger group with horns and vocals can make the performance central to the evening, with New Orleans funk and rhythm & blues."},
      {title: "Production that fits the room", text: "Share the venue, guest count, set times and sound expectations. Reid can discuss the lineup, equipment, breaks and a practical plan before you confirm."},
    ],
    options: [
      {title: "Poole & The Gang", description: "Original New Orleans funk and soulful R&B for a lively event.", href: "/bands/poole-and-the-gang"},
      {title: "Reid Poole & The Night Owls", description: "Warm swing and traditional brass-band sounds for distinctive celebrations.", href: "/bands/night-owls"},
    ],
    questions: [
      {question: "Do you travel outside Colorado Springs?", answer: "Reid welcomes inquiries throughout the Front Range and Colorado, including Pueblo, Denver and the mountain communities. Travel and lodging requirements are built into each quote as needed."},
      {question: "Can the band play at a comfortable volume?", answer: "Let Reid know whether music should support conversation, dancing or a featured performance. He will discuss the instrumentation and sound setup appropriate to the room."},
      {question: "What information should our event planner provide?", answer: "A date, venue, estimated attendance, desired music, approximate budget, performance schedule and any AV or access requirements are a useful starting point."},
    ],
  },
  {
    slug: "concerts-festivals",
    title: "Colorado Festival & Concert Bands",
    heading: "Original music for stages that care about the groove.",
    short: "Concerts & festivals",
    summary: "Original New Orleans funk, jazz and brass for stages, listening rooms and community celebrations.",
    description: "Book Colorado-based New Orleans funk, R&B, brass, swing and jazz for festivals, performing arts series, concerts and listening rooms. Meet Reid Poole’s bands.",
    intro: "Reid Poole is a trumpeter, singer and composer rooted in Fountain and Colorado Springs, with more than a decade playing professionally in New Orleans. His projects bring original music and an unmistakable live-band energy to festival stages and listening rooms.",
    image: "/images/photos/blue-stage-band.jpg",
    imageAlt: "Jazz ensemble performing under blue stage lighting",
    service: "performance",
    serviceType: "Concert and festival live music",
    moments: [
      {title: "Original funk and R&B", text: "Poole & The Gang is centered on trumpet and vocals, organ and drums; the expanded band adds guitar and an additional horn when the show and budget call for it."},
      {title: "Creative jazz and swing", text: "The quintet brings a modern jazz perspective, while the Night Owls draw from traditional New Orleans brass and swing. Pick the sound that suits your series."},
      {title: "Coordinating the show", text: "Discuss the set length, ticketing or guarantee, stage footprint, backline, sound, travel and promotional materials so all sides know what to expect."},
    ],
    options: [
      {title: "Poole & The Gang", description: "Core organ trio or expanded five-piece, groove-led originals.", href: "/bands/poole-and-the-gang"},
      {title: "Reid Poole Quintet", description: "Modern jazz, improvisation and original music.", href: "/bands/quintet"},
      {title: "Reid Poole & The Night Owls", description: "New Orleans brass and timeless swing.", href: "/bands/night-owls"},
    ],
    questions: [
      {question: "Can we arrange a double bill?", answer: "Yes. A complementary local or touring group can make for a great night. Tell Reid about the room and the proposed artist pairing."},
      {question: "Where can presenters find music and press materials?", answer: "Each band has a project page with a lineup, music archive and downloadable artwork. The photos and recordings pages offer additional materials; contact Reid for specific production or press requests."},
      {question: "What should we budget for a regional date?", answer: "Share your guarantee or artist budget, set length and production provisions. Lineups and travel costs can be discussed before either side commits."},
    ],
  },
  {
    slug: "new-orleans-brass-band",
    title: "Colorado New Orleans Brass Band & Second Line",
    heading: "Bring the second line to Colorado.",
    short: "Brass bands & second lines",
    summary: "Horns, drums and authentic New Orleans spirit for parades, weddings and Mardi Gras.",
    description: "Hire New Orleans-style brass band music for weddings, Mardi Gras, parades, festivals and community celebrations across Colorado. Talk with Reid Poole about your event.",
    intro: "There’s nothing quite like horns and drums bringing people together. Reid spent more than a decade in the New Orleans music community and brings that musical tradition home to Colorado through the Night Owls and flexible brass-band lineups.",
    image: "/images/photos/panorama-brass-band.jpg",
    imageAlt: "Reid Poole playing trumpet with a brass band outdoors",
    service: "performance",
    serviceType: "New Orleans-style brass band and second-line music",
    moments: [
      {title: "Wedding processions", text: "Celebrate the big moment with a second-line-inspired procession, or a stationary brass feature during the reception."},
      {title: "Mardi Gras and parades", text: "Bring rhythmic New Orleans brass to a community celebration. Route length, access, weather contingencies and parade permissions need to be coordinated with the organizer."},
      {title: "Community gatherings", text: "A brass ensemble can be a spirited centerpiece for a festival or public celebration, with the format and amplification arranged for the space."},
    ],
    options: [
      {title: "Reid Poole & The Night Owls", description: "New Orleans brass tradition and joyful swing; ask about the brass configuration.", href: "/bands/night-owls"},
      {title: "Poole & The Gang", description: "For the dance floor or stage, an organ-led group with funky second-line roots.", href: "/bands/poole-and-the-gang"},
    ],
    questions: [
      {question: "Do you offer a marching or stationary band?", answer: "Both formats can be discussed. Let Reid know the route, performance length, location and whether the music will move with guests or stay on a stage."},
      {question: "What about outdoor events?", answer: "Please share the event’s route or stage plan, access and weather backup. The organizer and band can work out a safe, practical setup."},
      {question: "How far will the brass band travel?", answer: "The band is based in Colorado Springs. Regional dates are welcome, with availability, travel and logistics considered in the quote."},
    ],
  },
];
