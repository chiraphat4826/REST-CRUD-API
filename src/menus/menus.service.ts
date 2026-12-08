import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;
    if (shop !== undefined && shop.trim() !== '') {
      const s = shop.trim().toLowerCase();
      filtered = filtered.filter((item) => item.shop.toLowerCase().includes(s));
    }
    if (maxPrice !== undefined) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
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
    return this.items.filter((item) => {
      const text = `${item.name} ${item.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Menu {
    const menu = this.items.find((item) => item.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return menu;
  }

  create(input: Omit<Menu, 'id'>): Menu {
    const created: Menu = { id: this.nextId++, ...input };
    this.items.push(created);
    return created;
  }

  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const menu = this.findOne(id);
    Object.assign(menu, changes);
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
  }
}