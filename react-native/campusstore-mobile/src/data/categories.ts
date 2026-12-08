export type Category = {
  id: string;
  name: string;
  image: string;
};

// Placeholder artwork with a short label on it, so the app needs no
// bundled image files. Swap the URLs for real photos any time.
const art = (label: string, background: string) =>
  `https://placehold.co/300x300/${background}/FFFFFF/png?text=${encodeURIComponent(label)}`;

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: art('Pens + Paper', '1F3A5F') },
  { id: '2', name: 'Snacks', image: art('Chips + Chai', 'C2571A') },
  { id: '3', name: 'Study Gear', image: art('Desk + Tech', '2E7D5B') },
  { id: '4', name: 'Bottles', image: art('Sip + Refill', '2A7F9E') },
  { id: '5', name: 'Room Essentials', image: art('Hostel Room', '7A4E9B') },
  { id: '6', name: 'Lab Gear', image: art('Coat + Goggles', '8A6D1F') },
];
