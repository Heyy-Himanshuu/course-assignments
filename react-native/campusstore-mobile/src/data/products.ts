export type Product = {
  id: string;
  categoryId: string; // matches Category.id in categories.ts
  name: string;
  price: number; // rupees, stored as a number; "₹" is added in the UI
  quantity: string; // pack size, e.g. "Pack of 5"
  image: string;
};

const art = (label: string, background: string) =>
  `https://placehold.co/300x300/${background}/FFFFFF/png?text=${encodeURIComponent(label)}`;

// Category "6" (Lab Gear) has no products on purpose: it is the real
// example of a valid category with an empty catalogue.
export const products: Product[] = [
  // 1 Stationery
  { id: 'p1', categoryId: '1', name: 'Spiral Notebook, Single Ruled', price: 85, quantity: '200 pages', image: art('Notebook', '1F3A5F') },
  { id: 'p2', categoryId: '1', name: 'Blue Gel Pens', price: 60, quantity: 'Pack of 5', image: art('Gel Pens', '1F3A5F') },
  { id: 'p3', categoryId: '1', name: 'Pastel Highlighters for Exam Revision', price: 120, quantity: 'Set of 6', image: art('Highlighters', '1F3A5F') },
  // 2 Snacks
  { id: 'p4', categoryId: '2', name: 'Masala Peanuts', price: 30, quantity: '150 g', image: art('Peanuts', 'C2571A') },
  { id: 'p5', categoryId: '2', name: 'Instant Cup Noodles', price: 45, quantity: '70 g cup', image: art('Noodles', 'C2571A') },
  { id: 'p6', categoryId: '2', name: 'Instant Coffee Sachets', price: 90, quantity: 'Box of 10', image: art('Coffee', 'C2571A') },
  // 3 Study Gear
  { id: 'p7', categoryId: '3', name: 'Foldable Laptop Stand', price: 499, quantity: '1 piece', image: art('Laptop Stand', '2E7D5B') },
  { id: 'p8', categoryId: '3', name: 'Scientific Calculator', price: 750, quantity: '1 piece', image: art('Calculator', '2E7D5B') },
  // 4 Bottles
  { id: 'p9', categoryId: '4', name: 'Steel Water Bottle', price: 349, quantity: '750 ml', image: art('Steel Bottle', '2A7F9E') },
  { id: 'p10', categoryId: '4', name: 'Insulated Coffee Flask', price: 599, quantity: '500 ml', image: art('Flask', '2A7F9E') },
  // 5 Room Essentials
  { id: 'p11', categoryId: '5', name: 'LED Desk Lamp with Clip', price: 450, quantity: '1 piece', image: art('Desk Lamp', '7A4E9B') },
  { id: 'p12', categoryId: '5', name: 'Extension Board, 4 Sockets', price: 380, quantity: '2 m cord', image: art('Extension', '7A4E9B') },
];
