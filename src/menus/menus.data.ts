export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ร้านป้าหน่อย', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำหมูเด้ง', shop: 'ร้านลุงชัย', category: 'noodle', price: 45, spicyLevel: 4 },
  { id: 3, name: 'ชาเย็น', shop: 'ร้านน้ำหวานคุณแอ๋ว', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมหวานแม่ศรี', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 5, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ร้านป้าหน่อย', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 6, name: 'บะหมี่แห้งเป็ดย่าง', shop: 'ร้านลุงชัย', category: 'noodle', price: 55, spicyLevel: 1 },
  { id: 7, name: 'อเมริกาโน่เย็น', shop: 'ร้านน้ำหวานคุณแอ๋ว', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 8, name: 'เฉาก๊วยนมสด', shop: 'ร้านขนมหวานแม่ศรี', category: 'dessert', price: 25, spicyLevel: 0 },
  { id: 9, name: 'ข้าวผัดกุ้ง', shop: 'ร้านป้าหน่อย', category: 'rice', price: 50, spicyLevel: 0 },
  { id: 10, name: 'เย็นตาโฟทรงเครื่อง', shop: 'ร้านลุงชัย', category: 'noodle', price: 45, spicyLevel: 2 },
];