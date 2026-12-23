export type HeroStat = { label: string; value: string };

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Tournament = {
  id: string;
  name: string;
  area: string;
  players: number;
  teams: number;
  format: string;
  minutes: number;
  image: string;
};

export type Team = { name: string; goals: number; logo: string };
export type MatchResult = { id: string; home: Team; away: Team };

export type Coach = {
  id: string;
  name: string;
  specialty: string;
  image: string;
};

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
};

export type BookingFormValues = {
  name: string;
  phone: string;
  date: string;
  time: string;
};
