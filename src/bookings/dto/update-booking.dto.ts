import type { BookingRoom } from '../bookings.data.js';

export class UpdateBookingDto {
  room?: BookingRoom;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}