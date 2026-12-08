export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'กัญญา สุขใจ', date: '2026-12-10', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'อนันต์ พัฒนา', date: '2026-12-11', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'พิมพ์ชนก แสงทอง', date: '2026-12-11', startHour: 14, hours: 2 },
  { id: 5, room: 'R301', bookedBy: 'ณัฐพล มีสุข', date: '2026-12-12', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'วิภาดา เจริญยิ่ง', date: '2026-12-12', startHour: 15, hours: 1 },
  { id: 7, room: 'R401', bookedBy: 'ธนากร รุ่งเรือง', date: '2026-12-13', startHour: 11, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'สริตา ยอดเยี่ยม', date: '2026-12-13', startHour: 9, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'ปิยะพงศ์ ก้าวไกล', date: '2026-12-14', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'อรอนงค์ งามสง่า', date: '2026-12-14', startHour: 10, hours: 4 },
];