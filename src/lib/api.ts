import axios from "axios";
import type {
  CamperDetails,
  CampersFilters,
  CampersResponse,
  Review,
  BookingData,
  BookingResponse,
} from "@/types/camper";

export const CAMPERS_PER_PAGE = 4;

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export async function fetchCampers(
  page: number,
  filters: CampersFilters,
): Promise<CampersResponse> {
  try {
    const { data } = await api.get<CampersResponse>("/campers", {
      params: { page, perPage: CAMPERS_PER_PAGE, ...filters },
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return {
        page: 1,
        perPage: CAMPERS_PER_PAGE,
        total: 0,
        totalPages: 0,
        campers: [],
      };
    }
    throw error;
  }
}

export async function fetchCamperById(id: string): Promise<CamperDetails> {
  const { data } = await api.get<CamperDetails>(`/campers/${id}`);
  return data;
}

export async function fetchCamperReviews(id: string): Promise<Review[]> {
  const { data } = await api.get<Review[]>(`/campers/${id}/reviews`);
  return data;
}

export async function createBooking(
  camperId: string,
  body: BookingData,
): Promise<BookingResponse> {
  const { data } = await api.post<BookingResponse>(
    `/campers/${camperId}/booking-requests`,
    body,
  );
  return data;
}
