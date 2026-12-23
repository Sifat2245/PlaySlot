export type TurfSlot = {
  time: string;
  available: boolean;
  price?: number;
  duration?: number;
  blocked?: boolean;
};

export type TurfOwner = {
  name: string;
  phone: string;
  email: string;
  demo?: boolean;
};

export type Turf = {
  id: string;
  name: string;
  slug: string;
  image: string;
  gallery: string[];
  description: string;
  lengthM: number;
  widthM: number;
  owner: TurfOwner;
  area: string;
  surface: string;
  players: number;
  price: number;
  duration?: number;
  rating: number;
  amenities: string[];
  slots: TurfSlot[];
  city?: string;
  address?: string;
  map?: string;
  sport?: string;
  active?: boolean;
  schedule?: Record<string, TurfSlot[]>;
  lastDate?: string;
};

export type TurfProps = { turf: Turf };
export type TurfListProps = { turfs: Turf[] };

export type TurfFiltersProps = TurfListProps & {
  filters: URLSearchParams;
  update: (key: string, value: string) => void;
  clear: () => void;
};
