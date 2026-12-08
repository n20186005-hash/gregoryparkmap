const town = 'https://www.google.lk/travel/hotels/entity/ChkIvv2AxNvv4JJFGg0vZy8xMXlqNXM0OHY2EAE?gl=lk&gsas=1&hl=en';
const townEast = 'https://www.google.lk/travel/hotels/entity/CgoI7sfV9pH2geUIEAE?gl=lk&hl=en';
const golf = 'https://www.google.lk/travel/hotels/entity/ChYI9v7-6vG4joIhGgovbS8wY3piMTluEAE?gl=lk&hl=en';
const grand = 'https://www.google.com/travel/hotels/entity/CgsInrzXkduc75iHARAB';

interface Rating {
  value: number;
  count: number;
  source: string;
}

export const ratings: Record<string, Rating | undefined> = {
  'victoria-park-nuwara-eliya': { value: 4.4, count: 10173, source: town },
  'seetha-amman-kovil': { value: 4.6, count: 4735, source: town },
  'horton-plains-national-park': { value: 4.6, count: 10752, source: town },
  'hakgala-botanic-gardens': { value: 4.5, count: 7829, source: town },
  'pedro-tea-estate': { value: 3.9, count: 185, source: town },
  'galways-land-national-park': { value: 4.2, count: 1113, source: golf },
  'nuwara-eliya-post-office': { value: 4.6, count: 653, source: golf },
  'nuwara-eliya-golf-club': { value: 4.4, count: 1266, source: golf },
  'lovers-leap-waterfall': { value: 4.6, count: 1836, source: townEast },
  'moon-plains': { value: 4.5, count: 3114, source: townEast },
  'ramboda-falls': { value: 4.6, count: 3177, source: golf },
  'bomburu-ella-waterfall': { value: 4.8, count: 1865, source: golf },
  'single-tree-hill': { value: 4.4, count: 661, source: golf },
  'grand-hotel-nuwara-eliya': { value: 4.6, count: 4617, source: grand },
};
