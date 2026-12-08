import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Equipment,
  EquipmentStatus,
  EquipmentType,
  equipments,
} from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: EquipmentType | undefined,
    status: EquipmentStatus | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (type) {
      filtered = filtered.filter((item) => item.type === type);
    }
    if (status) {
      filtered = filtered.filter((item) => item.status === status);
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
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((item) => item.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const created: Equipment = { id: this.nextId++, ...input };
    this.items.push(created);
    return created;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const equipment = this.findOne(id);
    Object.assign(equipment, changes);
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}