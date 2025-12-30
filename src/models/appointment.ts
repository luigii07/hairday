import type { Dayjs } from "dayjs";

export const STORAGE_KEY = "appointments";

export interface Appointment {
  id: number;
  datetime: Dayjs;
  client: string;
}