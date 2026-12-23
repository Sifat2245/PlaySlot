const times = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];
function demoSlots(offset: number) {
  return times.map((time, index) => ({
    time,
    available: (index + offset) % 5 !== 2,
  }));
}
export const stats = [
  { value: "48", label: "Premium Courts" },
  { value: "89+", label: "Verified Coaches" },
  { value: "12+", label: "Active Players" },
];
export const services = [
  {
    id: "1",
    title: "Premium court booking",
    description:
      "Compare surfaces and hourly rates, then choose a time that works for the squad.",
    icon: "/icons/offer-icon-1.svg",
  },
  {
    id: "2",
    title: "Tournaments",
    description:
      "Find the right format for your team, from five-a-side cups to full-pitch leagues.",
    icon: "/icons/offer-icon-2.svg",
  },
  {
    id: "3",
    title: "Pro coaches",
    description:
      "Work on your first touch, finishing and positioning with a specialist coach.",
    icon: "/icons/offer-icon-3.svg",
  },
];
export const articles = [
  {
    id: "8",
    title: "How to choose a pitch for your next match",
    excerpt:
      "Start with your squad size. A compact pitch gives ten players plenty of touches, while larger teams need space to stretch the defence. Check the surface before choosing boots.",
    image: "/blog/blog-08.jpg",
  },
  {
    id: "9",
    title: "Organising a football tournament",
    excerpt:
      "Set the format and match length first. Leave room between fixtures for warm-ups, share the draw with captains and agree on a tie-break rule before kick-off.",
    image: "/blog/blog-09.jpg",
  },
  {
    id: "10",
    title: "Keeping a weekly game going",
    excerpt:
      "Pick a regular evening, rotate captains and keep a short list of substitutes. Confirm the numbers a day ahead so everyone knows whether the match is on.",
    image: "/blog/blog-10.jpg",
  },
];
export const tournaments = [
  {
    id: "winter",
    name: "Winter Championship",
    area: "Mirpur",
    players: 5,
    teams: 8,
    format: "Knockout",
    minutes: 20,
    image: "/events/event-07.jpg",
  },
  {
    id: "kickoff",
    name: "Kickoff Cup",
    area: "Banani",
    players: 7,
    teams: 16,
    format: "Group stage and playoffs",
    minutes: 30,
    image: "/events/event-08.jpg",
  },
  {
    id: "nightfall",
    name: "Nightfall Classic",
    area: "Uttara",
    players: 11,
    teams: 12,
    format: "Round robin",
    minutes: 45,
    image: "/events/event-09.jpg",
  },
];
export const coaches = [
  {
    id: "1",
    name: "Diego Silva",
    specialty: "Strength and conditioning",
    image: "/team/team-img-1.png",
  },
  {
    id: "2",
    name: "Emma Johnson",
    specialty: "Youth development",
    image: "/team/team-img-2.png",
  },
  {
    id: "3",
    name: "Liam Martinez",
    specialty: "Ball control and finishing",
    image: "/team/team-img-3.png",
  },
  {
    id: "4",
    name: "Sophia Williams",
    specialty: "Team tactics",
    image: "/team/team-img-4.png",
  },
];
export const matches = [
  {
    id: "1",
    home: { name: "Titan Warriors", goals: 5, logo: "/icons/team-icon-1.svg" },
    away: { name: "Green Eagles", goals: 2, logo: "/icons/team-icon-2.svg" },
  },
  {
    id: "2",
    home: { name: "Crimson Knights", goals: 3, logo: "/icons/team-icon-3.svg" },
    away: { name: "Ivory Phoenix", goals: 1, logo: "/icons/team-icon-4.svg" },
  },
  {
    id: "3",
    home: { name: "Nova Strikers", goals: 3, logo: "/icons/team-icon-5.svg" },
    away: { name: "Steel Giants", goals: 3, logo: "/icons/team-icon-6.svg" },
  },
  {
    id: "4",
    home: { name: "Golden Lions", goals: 3, logo: "/icons/team-icon-7.svg" },
    away: { name: "Green Eagles", goals: 1, logo: "/icons/team-icon-2.svg" },
  },
];
export const turfs = [
  {
    name: "Turf Arena A1",
    area: "Mirpur",
    surface: "Artificial turf",
    players: 5,
    price: 1200,
    id: "1",
    slots: demoSlots(0),
  },
  {
    name: "Stadium Court B3",
    area: "Banani",
    surface: "Hybrid grass",
    players: 7,
    price: 1800,
    id: "2",
    slots: demoSlots(1),
  },
  {
    name: "Elite Pitch C2",
    area: "Uttara",
    surface: "Natural grass",
    players: 11,
    price: 3000,
    id: "3",
    slots: demoSlots(2),
  },
  {
    name: "Indoor Arena D1",
    area: "Dhanmondi",
    surface: "Indoor turf",
    players: 5,
    price: 1400,
    id: "4",
    slots: demoSlots(3),
  },
  {
    name: "Velocity Arena",
    area: "Gulshan",
    surface: "Artificial turf",
    players: 7,
    price: 2200,
    id: "5",
    slots: demoSlots(4),
  },
];
