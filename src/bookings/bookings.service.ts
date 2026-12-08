import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, BookingRoom, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: BookingRoom | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (room) {
      filtered = filtered.filter((item) => item.room === room);
    }
    if (date) {
      filtered = filtered.filter((item) => item.date === date);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(k),
    );
  }

  findOne(id: number): Booking {
    const booking = this.items.find((item) => item.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบรายการจองห้องประชุมรหัส ${id}`);
    }
    return booking;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    const created: Booking = { id: this.nextId++, ...input };
    this.items.push(created);
    return created;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}