import type { BookingRoom } from '../bookings.data.js';

export class CreateBookingDto {
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}