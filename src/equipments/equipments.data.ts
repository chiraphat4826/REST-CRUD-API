export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 Camera', type: 'camera', status: 'available', pricePerDay: 350, year: 2566 },
  { id: 2, name: 'ThinkPad X1 Carbon Laptop', type: 'laptop', status: 'available', pricePerDay: 500, year: 2567 },
  { id: 3, name: 'Raspberry Pi Weather Sensor', type: 'sensor', status: 'borrowed', pricePerDay: 120, year: 2565 },
  { id: 4, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 400, year: 2564 },
  { id: 5, name: 'Sony Alpha A6400 Camera', type: 'camera', status: 'borrowed', pricePerDay: 450, year: 2566 },
  { id: 6, name: 'MacBook Air M2 Laptop', type: 'laptop', status: 'repair', pricePerDay: 600, year: 2566 },
  { id: 7, name: 'Ultrasonic Distance Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 80, year: 2563 },
  { id: 8, name: 'BenQ MW560 Projector', type: 'projector', status: 'borrowed', pricePerDay: 380, year: 2562 },
  { id: 9, name: 'Fluke Thermal Sensor', type: 'sensor', status: 'available', pricePerDay: 250, year: 2567 },
  { id: 10, name: 'Dell Latitude 5440 Laptop', type: 'laptop', status: 'available', pricePerDay: 420, year: 2567 },
];