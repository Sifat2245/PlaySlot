export type TurfSlot = {
  time: string;
  available: boolean;
  price?: number;
  duration?: number;
  blocked?: boolean;
  held?: boolean;
};

export type TurfOwner = {
  name: string;
  phone: string;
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
export type TurfSummary = Pick<
  Turf,
  | "id"
  | "name"
  | "slug"
  | "image"
  | "area"
  | "city"
  | "sport"
  | "surface"
  | "players"
  | "price"
  | "rating"
> & { available: boolean };

export type TurfPage = {
  data: TurfSummary[];
  meta: { page: number; limit: number; total: number; totalPages: number };
};

export type TurfFilterOptions = {
  areas: string[];
  times: string[];
  surfaces: string[];
  amenities: string[];
  sizes: number[];
  maxPrice: number;
};

export type TurfFiltersProps = {
  options: TurfFilterOptions;
  filters: URLSearchParams;
  update: (key: string, value: string) => void;
  clear: () => void;
};
