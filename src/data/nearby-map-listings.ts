interface MapListing {
  url: string;
  rating?: { value: number; count: number; checked: string };
}

const byCid = (hex: string) => 'https://www.google.com/maps?cid=' + BigInt('0x' + hex).toString();
const byPlaceId = (id: string) => 'https://www.google.com/maps/place/?q=place_id:' + id;

export const mapListings: Record<string, MapListing | undefined> = {
  // Ratings here come from the matching Google Maps place card. The Hakgala
  // Department of National Botanic Gardens page embeds the card for this CID.
  'hakgala-botanic-gardens': { url: byCid('d9ed0d9523eaca78'), rating: { value: 4.5, count: 7853, checked: '2026-12-08' } },
  'devon-falls': { url: byPlaceId('ChIJP0IegNSc4zoRTOdTP3tnb9E') },
  'japan-peace-pagoda-walapane': { url: byPlaceId('ChIJi59DF9aD5DoR1mcgYmGglio') },
  'galways-land-national-park': { url: byPlaceId('ChIJqzeWFlqA4zoRfKAyZUgZNzQ') },
  'horton-plains-national-park': { url: byPlaceId('ChIJ73hL2y6I4zoRSXJ3U5GovM4') },
  'pidurutalagala': { url: byCid('2e692126d447a56f') },
  'christ-church-warleigh': { url: byCid('92f929ab52fb8803') },
  'victoria-park-nuwara-eliya': { url: byCid('843ed2324e961479') },
  'seetha-amman-kovil': { url: byCid('90934303a2feae92') },
  'single-tree-hill': { url: byCid('2a6ff577bec7f553') },
  'ambewela-railway-station': { url: 'https://maps.app.goo.gl/t2Qp7D5hocg5tEJE8' },
  'kadiyanlena-falls': { url: 'https://maps.app.goo.gl/DUnvnymhY7W5TFvH6' },
};
