export type Camper = {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: string[];
  coverImage: string;
  totalReviews: number;
};

export type CampersResponse = {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: Camper[];
};

export type CampersFilters = {
  location?: string;
  form?: string;
  engine?: string;
  transmission?: string;
};

export type GalleryImage = {
  id: string;
  thumb: string;
  original: string;
  order: number;
};

export type CamperDetails = Camper & {
  gallery: GalleryImage[];
};

export type Review = {
  id: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt: string;
};

export type BookingData = {
  name: string;
  email: string;
};

export type BookingResponse = {
  message: string;
};
